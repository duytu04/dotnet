import axios from 'axios';
import {
  ComicBook,
  ComicBookPayload,
  Customer,
  CustomerPayload,
  Rental,
  RentalPayload,
  RentalReportFilter,
  RentalReportRow
} from '../types';

const api = axios.create({
  baseURL: '/api'
});

export const comicBookApi = {
  getAll: async (): Promise<ComicBook[]> => {
    const { data } = await api.get<ComicBook[]>('/comicbooks');
    return data;
  },
  create: async (payload: ComicBookPayload): Promise<ComicBook> => {
    const { data } = await api.post<ComicBook>('/comicbooks', payload);
    return data;
  },
  update: async (id: number, payload: ComicBookPayload): Promise<ComicBook> => {
    const { data } = await api.put<ComicBook>(`/comicbooks/${id}`, payload);
    return data;
  },
  remove: async (id: number): Promise<void> => {
    await api.delete(`/comicbooks/${id}`);
  }
};

export const customerApi = {
  getAll: async (): Promise<Customer[]> => {
    const { data } = await api.get<Customer[]>('/customers');
    return data;
  },
  register: async (payload: CustomerPayload): Promise<Customer> => {
    const { data } = await api.post<Customer>('/customers/register', payload);
    return data;
  }
};

export const rentalApi = {
  getAll: async (): Promise<Rental[]> => {
    const { data } = await api.get<Rental[]>('/rentals');
    return data;
  },
  create: async (payload: RentalPayload): Promise<Rental> => {
    const { data } = await api.post<Rental>('/rentals', payload);
    return data;
  },
  updateReturn: async (id: number, payload: { returnDate?: string | null; status: string }): Promise<Rental> => {
    const { data } = await api.patch<Rental>(`/rentals/${id}/return`, payload);
    return data;
  }
};

export const reportsApi = {
  rentals: async (filter: RentalReportFilter): Promise<RentalReportRow[]> => {
    const { data } = await api.post<RentalReportRow[]>('/reports/rentals', filter);
    return data;
  }
};
