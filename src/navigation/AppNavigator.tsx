import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ScrollScreen} from '../components/Screen';
import {TabBar} from '../components/TabBar';
import {VisitStoreProvider, useVisitStore} from '../storage/VisitStore';
import {colors, shadow} from '../theme';
import type {Route, TabKey} from '../types';
import {getCartCount, getCartTotal} from '../utils/cart';
import {floatingActionHeight, floatingBarGap, tabBarHeight} from '../utils/layout';
import {BookingStatusScreen} from '../screens/BookingStatusScreen';
import {DiningScreen} from '../screens/DiningScreen';
import {DishDetailsScreen} from '../screens/DishDetailsScreen';
import {EventDetailsScreen} from '../screens/EventDetailsScreen';
import {EventsScreen} from '../screens/EventsScreen';
import {FoodRequestsScreen} from '../screens/FoodRequestsScreen';
import {GuestInfoScreen} from '../screens/GuestInfoScreen';
import {HomeScreen} from '../screens/HomeScreen';
import {MoreScreen} from '../screens/MoreScreen';
import {OnboardingScreen} from '../screens/OnboardingScreen';
import {OrderSuccessScreen} from '../screens/OrderSuccessScreen';
import {RequestCenterScreen} from '../screens/RequestCenterScreen';
import {ReviewOrderScreen} from '../screens/ReviewOrderScreen';
import {ServiceBookingScreen} from '../screens/ServiceBookingScreen';
import {ServiceRequestsScreen} from '../screens/ServiceRequestsScreen';
import {ServicesScreen} from '../screens/ServicesScreen';
import {SplashScreen} from '../screens/SplashScreen';
import {VisitPassScreen} from '../screens/VisitPassScreen';
import {VisitPlanScreen} from '../screens/VisitPlanScreen';
import {VisitorIdScreen} from '../screens/VisitorIdScreen';
import type {ScreenProps} from './types';

type Phase = 'splash' | 'onboarding' | 'app';

export function AppNavigator(): React.JSX.Element {
  return (
    <VisitStoreProvider>
      <NavigationRoot />
    </VisitStoreProvider>
  );
}

function NavigationRoot(): React.JSX.Element {
  const {ready, hasSeenOnboarding, completeOnboarding, state} = useVisitStore();
  const [phase, setPhase] = useState<Phase>('splash');
  const [activeTab, setActiveTab] = useState<TabKey>('visit');
  const [stack, setStack] = useState<Route[]>([]);
  const cartCount = getCartCount(state.cart);
  const cartTotal = getCartTotal(state.cart);

  useEffect(() => {
    if (!ready) {
      return undefined;
    }
    const timer = setTimeout(() => {
      setPhase(hasSeenOnboarding ? 'app' : 'onboarding');
    }, 5000);
    return () => clearTimeout(timer);
  }, [ready, hasSeenOnboarding]);

  const navigate = useCallback((route: Route) => {
    setStack(current => [...current, route]);
  }, []);

  const goBack = useCallback(() => {
    setStack(current => current.slice(0, -1));
  }, []);

  const switchTab = useCallback((tab: TabKey) => {
    setActiveTab(tab);
    setStack([]);
  }, []);

  const openPass = useCallback(() => {
    navigate({name: 'visitPass'});
  }, [navigate]);

  const screenProps = useMemo(
    () => ({
      navigate,
      goBack,
      switchTab,
      openPass,
    }),
    [navigate, goBack, switchTab, openPass],
  );

  if (phase === 'splash') {
    return <SplashScreen />;
  }

  if (phase === 'onboarding') {
    return (
      <OnboardingScreen
        onDone={() => {
          completeOnboarding();
          setPhase('app');
        }}
      />
    );
  }

  const route = stack[stack.length - 1];
  if (route) {
    return renderRoute(route, screenProps);
  }
  const showFloatingCart = activeTab === 'dining' && cartCount > 0;

  return (
    <View style={styles.root}>
      <ScrollScreen withTabBar extraBottomPadding={showFloatingCart ? floatingActionHeight + 16 : 0}>
        {renderTab(activeTab, screenProps)}
      </ScrollScreen>
      {showFloatingCart ? (
        <Pressable onPress={() => navigate({name: 'reviewOrder'})} style={[styles.floatingCart, shadow]}>
          <View style={styles.floatingCartBadge}>
            <Text style={styles.floatingCartBadgeText}>{cartCount}</Text>
          </View>
          <Text numberOfLines={1} style={styles.floatingCartText}>{cartCount} items in order</Text>
          <Text style={styles.floatingCartTotal}>${cartTotal} ›</Text>
        </Pressable>
      ) : null}
      <TabBar active={activeTab} onChange={switchTab} />
    </View>
  );
}

function renderTab(tab: TabKey, props: ScreenProps) {
  switch (tab) {
    case 'events':
      return <EventsScreen {...props} />;
    case 'dining':
      return <DiningScreen {...props} />;
    case 'services':
      return <ServicesScreen {...props} />;
    case 'more':
      return <MoreScreen {...props} />;
    case 'visit':
    default:
      return <HomeScreen {...props} />;
  }
}

function renderRoute(route: Route, props: ScreenProps) {
  switch (route.name) {
    case 'visitorId':
      return <VisitorIdScreen {...props} />;
    case 'visitPass':
      return <VisitPassScreen {...props} />;
    case 'eventDetails':
      return <EventDetailsScreen {...props} eventId={route.eventId} />;
    case 'dishDetails':
      return <DishDetailsScreen {...props} dishId={route.dishId} />;
    case 'reviewOrder':
      return <ReviewOrderScreen {...props} />;
    case 'orderSuccess':
      return <OrderSuccessScreen {...props} />;
    case 'foodRequests':
      return <FoodRequestsScreen {...props} />;
    case 'serviceBooking':
      return <ServiceBookingScreen {...props} serviceId={route.serviceId} />;
    case 'bookingStatus':
      return <BookingStatusScreen {...props} requestId={route.requestId} />;
    case 'serviceRequests':
      return <ServiceRequestsScreen {...props} />;
    case 'guestInfo':
      return <GuestInfoScreen {...props} />;
    case 'visitPlan':
      return <VisitPlanScreen {...props} />;
    case 'requestCenter':
      return <RequestCenterScreen {...props} />;
    default:
      return <HomeScreen {...props} />;
  }
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  floatingCart: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: floatingBarGap + tabBarHeight + 10,
    minHeight: floatingActionHeight,
    borderRadius: 14,
    backgroundColor: colors.gold,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    zIndex: 20,
  },
  floatingCartBadge: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingCartBadgeText: {
    color: '#171204',
    fontSize: 13,
    fontWeight: '900',
  },
  floatingCartText: {
    flex: 1,
    color: '#171204',
    fontSize: 14,
    fontWeight: '900',
  },
  floatingCartTotal: {
    color: '#171204',
    fontSize: 14,
    fontWeight: '900',
  },
});
