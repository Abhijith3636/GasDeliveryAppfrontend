import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from '../models/customer.model';

@Injectable({ providedIn: 'root' })
export class CustomerService {

  private apiUrl = "https://localhost:7075/api";

  constructor(private http: HttpClient) {}

  // --- CUSTOMERS ---

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.apiUrl}/customers`);
  }

  getCustomer(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.apiUrl}/customers/${id}`);
  }

  addCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(`${this.apiUrl}/customers`, customer);
  }

  updateCustomer(id: number, customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.apiUrl}/customers/${id}`, customer);
  }

  deleteCustomer(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/customers/${id}`);
  }

  // --- DELIVERIES ---

  getDeliveries(customerId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/deliveries/by-customer/${customerId}`);
  }

  addDelivery(delivery: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/deliveries`, delivery);
  }

  getTodayDeliveries(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/deliveries/today`);
  }
  getDeliveriesLast7Days() {
  return this.http.get<any[]>(`${this.apiUrl}/deliveries/last7days`);
}
}
