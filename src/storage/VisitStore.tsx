import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {dishes, emptyVisitorProfile, initialVisitState, services} from '../data/content';
import type {DiningRequest, ServiceRequest, VisitState, VisitorProfile} from '../types';
import {persistentStorage} from './storageAdapter';

type ServiceBookingInput = {
  serviceId: string;
  guestName: string;
  date: string;
  time: string;
  guests: string;
  specialRequest: string;
  notes: string;
};

type VisitStoreValue = {
  ready: boolean;
  hasSeenOnboarding: boolean;
  state: VisitState;
  completeOnboarding: () => void;
  toggleSavedEvent: (eventId: string) => void;
  toggleFavoriteDish: (dishId: string) => void;
  setCartQuantity: (dishId: string, quantity: number) => void;
  clearCart: () => void;
  submitDiningOrder: () => DiningRequest | null;
  submitServiceRequest: (input: ServiceBookingInput) => ServiceRequest;
  saveVisitorProfile: (input: Omit<VisitorProfile, 'id' | 'statusLabel' | 'created'>) => VisitorProfile;
  clearVisitPlan: () => void;
};

const stateKey = 'prestige-crown-visit-state-v3';
const onboardingKey = 'prestige-crown-onboarding-v1';
const VisitStoreContext = createContext<VisitStoreValue | null>(null);

const emptyVisitState: VisitState = {
  visitorProfile: emptyVisitorProfile,
  savedEventIds: [],
  favoriteDishIds: [],
  cart: {},
  diningRequests: [],
  serviceRequests: [],
  note: '',
};

function mergeState(value: Partial<VisitState> | null): VisitState {
  return {
    ...initialVisitState,
    ...value,
    visitorProfile: value?.visitorProfile ?? initialVisitState.visitorProfile,
    cart: value?.cart ?? initialVisitState.cart,
    savedEventIds: value?.savedEventIds ?? initialVisitState.savedEventIds,
    favoriteDishIds: value?.favoriteDishIds ?? initialVisitState.favoriteDishIds,
    diningRequests: value?.diningRequests ?? initialVisitState.diningRequests,
    serviceRequests: value?.serviceRequests ?? initialVisitState.serviceRequests,
  };
}

function buildVisitorId(room: string) {
  const roomCode = room.replace(/\D/g, '') || '0000';
  const seed = `${Date.now()}`.slice(-5);
  return `CCV-${seed}-RM${roomCode}`;
}

function statusLabelFor(status: string) {
  if (status === 'Created') {
    return 'CREATED';
  }
  if (status === 'Awaiting Reception') {
    return 'AWAITING RECEPTION';
  }
  return 'NOT CREATED';
}

function nowLabel() {
  const date = new Date();
  const hours = date.getHours();
  const minutes = `${date.getMinutes()}`.padStart(2, '0');
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const hour = hours % 12 || 12;
  return `${hour}:${minutes} ${suffix}`;
}

export function VisitStoreProvider({children}: {children: React.ReactNode}): React.JSX.Element {
  const [ready, setReady] = useState(false);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [state, setState] = useState<VisitState>(initialVisitState);

  useEffect(() => {
    let mounted = true;
    Promise.all([persistentStorage.getItem(stateKey), persistentStorage.getItem(onboardingKey)])
      .then(([storedState, storedOnboarding]) => {
        if (!mounted) {
          return;
        }
        const parsedState = storedState ? JSON.parse(storedState) : null;
        setState(mergeState(parsedState));
        setHasSeenOnboarding(storedOnboarding === 'true');
      })
      .catch(() => {
        if (mounted) {
          setState(initialVisitState);
          setHasSeenOnboarding(false);
        }
      })
      .finally(() => {
        if (mounted) {
          setReady(true);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (ready) {
      persistentStorage.setItem(stateKey, JSON.stringify(state)).catch(() => undefined);
    }
  }, [ready, state]);

  const completeOnboarding = useCallback(() => {
    setHasSeenOnboarding(true);
    persistentStorage.setItem(onboardingKey, 'true').catch(() => undefined);
  }, []);

  const toggleSavedEvent = useCallback((eventId: string) => {
    setState(current => {
      const exists = current.savedEventIds.includes(eventId);
      return {
        ...current,
        savedEventIds: exists
          ? current.savedEventIds.filter(id => id !== eventId)
          : [...current.savedEventIds, eventId],
      };
    });
  }, []);

  const toggleFavoriteDish = useCallback((dishId: string) => {
    setState(current => {
      const exists = current.favoriteDishIds.includes(dishId);
      return {
        ...current,
        favoriteDishIds: exists
          ? current.favoriteDishIds.filter(id => id !== dishId)
          : [...current.favoriteDishIds, dishId],
      };
    });
  }, []);

  const setCartQuantity = useCallback((dishId: string, quantity: number) => {
    setState(current => {
      const nextCart = {...current.cart};
      if (quantity <= 0) {
        delete nextCart[dishId];
      } else {
        nextCart[dishId] = quantity;
      }
      return {...current, cart: nextCart};
    });
  }, []);

  const clearCart = useCallback(() => {
    setState(current => ({...current, cart: {}}));
  }, []);

  const submitDiningOrder = useCallback(() => {
    const entries = Object.entries(state.cart).filter(([, quantity]) => quantity > 0);
    if (!entries.length) {
      return null;
    }
    const total = entries.reduce((sum, [dishId, quantity]) => {
      const dish = dishes.find(item => item.id === dishId);
      return sum + (dish?.price ?? 0) * quantity;
    }, 0);
    const itemSummary = entries
      .map(([dishId, quantity]) => {
        const dish = dishes.find(item => item.id === dishId);
        return `${dish?.title ?? 'Dining Item'} x${quantity}`;
      })
      .join(', ');
    const request: DiningRequest = {
      id: `dining-${Date.now()}`,
      title: `Dining Order - ${entries.length} items`,
      itemSummary,
      total,
      submittedAt: nowLabel(),
      status: 'SUBMITTED',
    };
    setState(current => ({
      ...current,
      cart: {},
      diningRequests: [request, ...current.diningRequests],
    }));
    return request;
  }, [state.cart]);

  const submitServiceRequest = useCallback((input: ServiceBookingInput) => {
    const service = services.find(item => item.id === input.serviceId);
    const request: ServiceRequest = {
      id: `service-${Date.now()}`,
      serviceId: input.serviceId,
      title: service?.title ?? 'Guest Service',
      type: service?.tag ?? 'Guest Care',
      date: input.date,
      time: input.time,
      guests: input.guests,
      submittedAt: nowLabel(),
      status: 'WAITING FOR CONFIRMATION',
    };
    setState(current => ({
      ...current,
      serviceRequests: [request, ...current.serviceRequests],
    }));
    return request;
  }, []);

  const saveVisitorProfile = useCallback((input: Omit<VisitorProfile, 'id' | 'statusLabel' | 'created'>) => {
    const profile: VisitorProfile = {
      ...input,
      id: input.status === 'Not Created' ? 'Not issued' : buildVisitorId(input.room),
      statusLabel: statusLabelFor(input.status),
      created: input.status !== 'Not Created',
    };
    setState(current => ({
      ...current,
      visitorProfile: profile,
    }));
    return profile;
  }, []);

  const clearVisitPlan = useCallback(() => {
    setState(emptyVisitState);
  }, []);

  const value = useMemo<VisitStoreValue>(
    () => ({
      ready,
      hasSeenOnboarding,
      state,
      completeOnboarding,
      toggleSavedEvent,
      toggleFavoriteDish,
      setCartQuantity,
      clearCart,
      submitDiningOrder,
      submitServiceRequest,
      saveVisitorProfile,
      clearVisitPlan,
    }),
    [
      ready,
      hasSeenOnboarding,
      state,
      completeOnboarding,
      toggleSavedEvent,
      toggleFavoriteDish,
      setCartQuantity,
      clearCart,
      submitDiningOrder,
      submitServiceRequest,
      saveVisitorProfile,
      clearVisitPlan,
    ],
  );

  return <VisitStoreContext.Provider value={value}>{children}</VisitStoreContext.Provider>;
}

export function useVisitStore() {
  const value = useContext(VisitStoreContext);
  if (!value) {
    throw new Error('VisitStoreProvider is missing');
  }
  return value;
}
