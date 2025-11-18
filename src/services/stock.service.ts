import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class StockService {

  private apiUrl = "https://localhost:7075/api/stock";

  constructor(private http: HttpClient) {}

  getStock() {
    return this.http.get<any>(this.apiUrl);
  }

  updateStock(data: any) {
    return this.http.put(this.apiUrl, data);
  }
}
