
export enum DestinationOption {
  BEACH = 'Beach',
  MOUNTAIN = 'Mountain',
  CITY = 'City',
  COUNTRYSIDE = 'Countryside',
}

export interface FormData {
  name: string;
  email: string;
  phone: string;
  destination: DestinationOption;
  travelDates: string;
  travelers: number;
  message: string;
}
