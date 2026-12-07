export interface IAPIResponse<T> {
  status: boolean | number;
  message: string;
  data: T | null;
  error?: string;
}
export interface INameable {
  firstName?: string;
  lastName?: string;
  name: string;
}

export interface IDropdownOption {
  label: string;
  value: string;
  code?: string;
}

export type EnumType<T> = {
  [key in keyof T]: T[key] extends string | number ? T[key] : never;
};

export enum AttachmentType {
  Image = 'image/jpeg',
  Pdf = 'application/pdf',
}

export interface IAttachment {
  id: string;
  src: string;
  type: AttachmentType;
  name?: string;
  sizeInBytes?: number;
  url: string;
}

export interface ICoordinates {
  lat: number;
  lng: number;
}

export interface AddressComponents {
  city: string;
  state: string;
  country: string;
}

export interface ILocation {
  location: ICoordinates;
}

export interface GeocodingResponse {
  results: GeocodingResult[];
  status: string;
  error_message?: string;
}

export interface GeocodingResult {
  address_components: AddressComponent[];
  formatted_address: string;
  geometry: ILocation;
}

export interface AddressComponent {
  long_name: string;
  short_name: string;
  types: string[];
}

export interface RepairRequestFormValues {
  machineryType: string;
  repairIssue: string;
  serviceCategory: string;
  urgency: string;
  notes: string;
  address: string;
  location: ICoordinates;
  attachment: IAttachment[];
}

export interface IPreferences {
  language: string;
  enableNotifications: boolean;
  privacyPolicyAccepted: boolean;
}

export interface IPaginationResponse<T> {
  results: T[];
  totalPages: number;
}

export interface ITimezone {
  zoneName: string;
  gmtOffset: number;
  gmtOffsetName: string;
  abbreviation: string;
  tzName: string;
}

export interface IkCountry {
  isoCode: string;
  name: string;
  phonecode: string;
  flag: string;
  currency: string;
  latitude: string;
  longitude: string;
  timezones: ITimezone[];
}

export interface IState {
  name: string;
  isoCode: string;
  countryCode: string;
  latitude: string;
  longitude: string;
}

export interface ICity {
  name: string;
  countryCode: string;
  stateCode: string;
  latitude: string;
  longitude: string;
}
