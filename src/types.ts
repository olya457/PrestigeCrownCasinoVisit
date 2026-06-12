import type {ImageSourcePropType} from 'react-native';

export type TabKey = 'visit' | 'events' | 'dining' | 'services' | 'more';

export type EventItem = {
  id: string;
  title: string;
  tag: string;
  dateTime: string;
  location: string;
  description: string;
  expect: string;
  bestFor: string;
  dressMood: string;
  guestNote: string;
};

export type DishItem = {
  id: string;
  title: string;
  category: string;
  price: number;
  bestFor: string;
  description: string;
  preparation: string;
  pairing: string;
  allergen: string;
  image: ImageSourcePropType;
};

export type ServiceItem = {
  id: string;
  icon: string;
  title: string;
  tag: string;
  time: string;
  description: string;
};

export type DiningRequest = {
  id: string;
  title: string;
  itemSummary: string;
  total: number;
  submittedAt: string;
  status: string;
};

export type ServiceRequest = {
  id: string;
  serviceId: string;
  title: string;
  type: string;
  date: string;
  time: string;
  guests: string;
  submittedAt: string;
  status: string;
};

export type VisitorProfile = {
  id: string;
  room: string;
  name: string;
  type: string;
  status: string;
  statusLabel: string;
  created: boolean;
};

export type VisitState = {
  visitorProfile: VisitorProfile;
  savedEventIds: string[];
  favoriteDishIds: string[];
  cart: Record<string, number>;
  diningRequests: DiningRequest[];
  serviceRequests: ServiceRequest[];
  note: string;
};

export type Route =
  | {name: 'visitorId'}
  | {name: 'visitPass'}
  | {name: 'eventDetails'; eventId: string}
  | {name: 'dishDetails'; dishId: string}
  | {name: 'reviewOrder'}
  | {name: 'orderSuccess'}
  | {name: 'foodRequests'}
  | {name: 'serviceBooking'; serviceId: string}
  | {name: 'bookingStatus'; requestId: string}
  | {name: 'serviceRequests'}
  | {name: 'guestInfo'}
  | {name: 'visitPlan'}
  | {name: 'requestCenter'};
