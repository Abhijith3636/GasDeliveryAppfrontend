import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer.model';



@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-5xl mx-auto p-4 sm:p-6">

      <!-- HEADER -->
      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
        <h1 class="text-2xl sm:text-3xl font-bold">Customers</h1>

        <button 
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full sm:w-auto"
          (click)="goToAddCustomer()">
          + Add Customer
        </button>
      </div>

      <!-- SEARCH + SORT -->
      <div class="flex flex-col sm:flex-row gap-3 mb-5">
        <input 
          class="border p-2 rounded w-full"
          placeholder="Search by name or phone"
          [(ngModel)]="searchText"
          (input)="applyFilters()"
        />

        <select 
          class="border p-2 rounded w-full sm:w-48"
          [(ngModel)]="sortBy"
          (change)="applyFilters()">
          <option value="">Sort By</option>
          <option value="name">Name</option>
          <option value="outstanding">Outstanding</option>
          <option value="pending">Pending Cylinders</option>
        </select>
      </div>

      <!-- DESKTOP TABLE -->
      <div class="hidden sm:block">
        <table class="w-full bg-white shadow rounded overflow-hidden">
          <thead class="bg-gray-100 border-b">
            <tr>
              <th class="p-3 text-left">Shop</th>
              <th class="p-3 text-left">Phone</th>
              <th class="p-3 text-left">Outstanding</th>
              <th class="p-3 text-left">Pending Cylinders</th>
              <th class="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr *ngFor="let c of filteredCustomers" class="border-b hover:bg-gray-50">
              <td class="p-3">{{ c.shopName }}</td>
              <td class="p-3">{{ c.phone }}</td>
              <td class="p-3 text-orange-600 font-semibold">₹{{ c.outstanding }}</td>
              <td class="p-3 text-red-600 font-semibold">{{ c.pendingCylinders }}</td>

              <td class="p-3 text-center">
                <div class="flex gap-2 justify-center">

                  <button 
                    class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
                    (click)="openDelivery(c)">
                    Delivery
                  </button>

                  <button 
                    class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                    (click)="editCustomer(c)">
                    Edit
                  </button>

                  <button 
                    class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                    (click)="deleteCustomer(c.id)">
                    Delete
                  </button>

                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- MOBILE CARD VIEW -->
      <div class="sm:hidden flex flex-col gap-4">
        <div 
          *ngFor="let c of filteredCustomers"
          class="bg-white shadow rounded p-4">

          <p class="text-lg font-bold">{{ c.shopName }}</p>
          <p class="text-gray-600">📞 {{ c.phone }}</p>

          <div class="mt-3 flex justify-between text-sm">
            <span class="font-semibold text-orange-600">₹{{ c.outstanding }} Out</span>
            <span class="font-semibold text-red-600">{{ c.pendingCylinders }} Pending</span>
          </div>

          <div class="mt-4 flex flex-wrap gap-2">

            <button 
              class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded flex-1"
              (click)="openDelivery(c)">
              Delivery
            </button>

            <button 
              class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded flex-1"
              (click)="editCustomer(c)">
              Edit
            </button>

            <button 
              class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded flex-1"
              (click)="deleteCustomer(c.id)">
              Delete
            </button>

          </div>
        </div>
      </div>

    </div>
  `
})
export class CustomersComponent {

  searchText = "";
  sortBy = "";
  allCustomers: Customer[] = [];
  filteredCustomers: Customer[] = [];

  constructor(private customerService: CustomerService, private router: Router) {}

  ngOnInit() {
    this.loadCustomers();
  }

  loadCustomers() {
    this.customerService.getCustomers().subscribe(res => {
      this.allCustomers = res;
      this.filteredCustomers = res;
    });
  }

  applyFilters() {
    let list = [...this.allCustomers];
    const t = this.searchText.trim().toLowerCase();

    if (t !== "") {
      list = list.filter(c =>
        c.shopName.toLowerCase().includes(t) ||
        c.phone.includes(t)
      );
    }

    if (this.sortBy === "name")
      list.sort((a, b) => a.shopName.localeCompare(b.shopName));

    if (this.sortBy === "outstanding")
      list.sort((a, b) => b.outstanding - a.outstanding);

    if (this.sortBy === "pending")
      list.sort((a, b) => b.pendingCylinders - a.pendingCylinders);

    this.filteredCustomers = list;
  }

  openDelivery(c: Customer) {
    this.router.navigate(['/delivery', c.id]);
  }

  editCustomer(c: Customer) {
    this.router.navigate(['/customer-form', c.id]);
  }

  deleteCustomer(id: number) {
    if (!confirm("Are you sure?")) return;

    this.customerService.deleteCustomer(id).subscribe(() => {
      this.loadCustomers();
    });
  }

  goToAddCustomer() {
    this.router.navigate(['/customer-form']);
  }
}
