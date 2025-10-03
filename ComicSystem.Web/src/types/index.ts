export interface ComicBook {
  comicBookId: number;
  title: string;
  author: string;
  pricePerDay: number;
}

export interface ComicBookPayload {
  title: string;
  author: string;
  pricePerDay: number;
}

export interface Customer {
  customerId: number;
  fullName: string;
  phoneNumber: string;
  registrationDate: string;
}

export interface CustomerPayload {
  fullName: string;
  phoneNumber: string;
  registrationDate: string;
}

export interface RentalDetailPayload {
  comicBookId: number;
  quantity: number;
  pricePerDay: number;
}

export interface RentalPayload {
  customerId: number;
  rentalDate: string;
  returnDate?: string | null;
  status: string;
  details: RentalDetailPayload[];
}

export interface RentalDetail extends RentalDetailPayload {
  rentalDetailId: number;
  rentalId: number;
  comicBookTitle: string;
}

export interface Rental {
  rentalId: number;
  customerId: number;
  rentalDate: string;
  returnDate?: string | null;
  status: string;
  details: RentalDetail[];
}

export interface RentalReportFilter {
  startDate: string;
  endDate: string;
}

export interface RentalReportRow {
  bookName: string;
  rentalDate: string;
  returnDate?: string | null;
  customerName: string;
  quantity: number;
}
