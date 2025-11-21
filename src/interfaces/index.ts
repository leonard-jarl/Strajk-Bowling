export interface BookingRequest {
  when: string;
  lanes: number;
  people: number;
  shoes: number[];
}

export interface BookingResponse {
  when: string;
  lanes: number;
  people: number;
  shoes: number[];
  price: number;
  bookingId: string;
  active: boolean;
}

export interface BookingDetailsFormProps {
  when: string;
  who: number;
  lanes: number;
  bookingNumber: string;
  total: number;
}

export type LogoSize = "big" | "small";

export interface LogoProps {
  size: LogoSize;
}

export interface NavOverlayProps {
  isOpen: boolean;
  isClosing: boolean;
  onClose: () => void;
}

export interface PageHeaderProps {
  title: string;
}

export interface BookingDetails {
  when: string;
  lanes: number;
  people: number;
  shoes: number[];
  price: number;
  bookingId: string;
  active: boolean;
}

export interface ApiResponse {
  bookingDetails: BookingDetails;
}

export interface ConfirmationState {
  success: boolean;
  bookingResponse: ApiResponse;
  error?: string;
}
