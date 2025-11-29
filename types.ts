export enum CoachType {
  GENERAL = 'General',
  UNRESERVED = 'Unreserved',
  SECOND_SITTING = 'Second Sitting (2S)',
  SLEEPER = 'Sleeper (SL)',
  AC_3_TIER = 'AC 3 Tier (3A)',
  AC_2_TIER = 'AC 2 Tier (2A)',
  AC_1_CLASS = 'AC First Class (1A)',
  CHAIR_CAR = 'AC Chair Car (CC)'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  isVeg: boolean;
  isRecommended?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface OrderDetails {
  trainNumber: string;
  coachType: CoachType;
  station: string;
  locationDescription: string;
  phoneNumber: string;
}

export interface Order {
  id: string;
  details: OrderDetails;
  items: CartItem[];
  totalAmount: number;
  status: 'confirmed' | 'preparing' | 'delivered';
  timestamp: number;
}
