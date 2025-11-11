// User types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: string;
  address?: Address[];
}

export interface Address {
  id: string;
  title: string;
  address: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
}

// Barber Shop types
export interface BarberShop {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  averageServiceTime: string;
  openingHours: OpeningHours;
  address: ShopAddress;
  phone: string;
  email: string;
  categories: string[];
  isOpen: boolean;
  distance: number;
}

export interface OpeningHours {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}

export interface ShopAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  latitude: number;
  longitude: number;
}

// Service types
export interface Service {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: string;
  barberShopId: string;
  barberShopName: string;
  duration: number; // Duration in minutes
  isAvailable: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  icon: string;
}

// Cart types
export interface CartItem extends Service {
  quantity: number;
  totalPrice: number;
  specialInstructions?: string;
  appointmentDate?: string;
  appointmentTime?: string;
}

// Appointment types
export interface Appointment {
  id: string;
  userId: string;
  barberShopId: string;
  barberShopName: string;
  barberId?: string;
  barberName?: string;
  services: AppointmentService[];
  totalAmount: number;
  tax: number;
  grandTotal: number;
  status: AppointmentStatus;
  appointmentDate: Date;
  appointmentTime: string;
  duration: number;
  customerAddress: Address;
  paymentMethod: string;
  specialInstructions?: string;
}

export interface AppointmentService {
  id: string;
  serviceId: string;
  name: string;
  image: string;
  price: number;
  duration: number;
  totalPrice: number;
  specialInstructions?: string;
}

export type AppointmentStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'in_progress' 
  | 'completed' 
  | 'cancelled'
  | 'no_show';

// Navigation types
export type RootStackParamList = {
  Welcome: undefined;
  Auth: undefined;
  MainStack: undefined;
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
  Main: undefined;
  BarberShop: { barberShopId: string };
  ServiceDetail: { service: Service };
  Cart: undefined;
  Appointment: undefined;
  Checkout: undefined;
  AppointmentTracking: { appointmentId: string };
  Profile: undefined;
  AppointmentHistory: undefined;
  EditProfile: undefined;
  AddAddress: undefined;
  Search: { query?: string };
  Filter: undefined;
  Favorites: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Cart: undefined;
  Appointments: undefined;
  Profile: undefined;
};

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

// Filter types
export interface FilterOptions {
  categories: string[];
  priceRange: {
    min: number;
    max: number;
  };
  rating: number;
  duration: number;
  sortBy: 'rating' | 'price_low' | 'price_high' | 'duration' | 'popularity';
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

// Cart state types
export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
  tax: number;
  grandTotal: number;
}

// Loading states
export enum LoadingState {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error',
}

// Component Props types
export interface ServiceCardProps {
  item: Service;
  onPress: (item: Service) => void;
  onAddToCart?: (item: Service) => void;
}

export interface CategoryCardProps {
  item: Category;
  onPress: (category: Category) => void;
}

export interface CartItemComponentProps {
  item: CartItem;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemove: (itemId: string) => void;
}

// Form types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface SignupFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// Hook return types
export interface UseAuthReturn {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
}

export interface UseCartReturn {
  items: CartItem[];
  total: number;
  itemCount: number;
  tax: number;
  grandTotal: number;
  addToCart: (item: Service, quantity?: number, specialInstructions?: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  updateSpecialInstructions: (itemId: string, instructions: string) => void;
}

// Redux types
export type RootState = {
  auth: AuthState;
  cart: CartState;
};

// Screen types for navigation state
export type Screen = 'welcome' | 'login' | 'signup' | 'home' | 'barbershop' | 'serviceDetail' | 'cart' | 'profile';

// Notification types
export interface NotificationData {
  id: string;
  title: string;
  body: string;
  type: 'appointment_update' | 'promotion' | 'general';
  data?: any;
  timestamp: Date;
  isRead: boolean;
}
