import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-delivery-details',
  standalone: true,
  imports: [CommonModule, DatePipe,FormsModule],
  template: `
    <div class="max-w-3xl mx-auto p-4 sm:p-6">

      <!-- LOADING -->
      <div *ngIf="loading" class="text-center py-10 text-gray-500">
        Loading customer...
      </div>

      <!-- IF CUSTOMER EXISTS -->
      <div *ngIf="!loading && customer">

        <!-- CUSTOMER CARD -->
        <div class="bg-white shadow rounded p-5 mb-6">
          <h2 class="text-2xl font-bold mb-4">{{ customer.shopName }}</h2>

          <div class="space-y-1 text-gray-700">
            <p><strong>Phone:</strong> {{ customer.phone }}</p>
            <p><strong>Address:</strong> {{ customer.address }}</p>
            <p><strong>ID:</strong> {{ customer.id }}</p>
          </div>
        </div>

        <!-- SUMMARY CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          
          <div class="bg-orange-50 border border-orange-200 rounded p-4 shadow">
            <p class="text-gray-600 text-sm">Outstanding Amount</p>
            <p class="text-2xl font-bold text-orange-700">₹{{ customer.outstanding }}</p>
          </div>

          <div class="bg-red-50 border border-red-200 rounded p-4 shadow">
            <p class="text-gray-600 text-sm">Pending Empty Cylinders</p>
            <p class="text-2xl font-bold text-red-700">{{ customer.pendingCylinders }}</p>
          </div>

        </div>

        <!-- FILTERS -->
        <div class="flex flex-col sm:flex-row gap-3 mb-4">

          <select class="border p-2 rounded w-full sm:w-40"
                  [(ngModel)]="filterStatus"
                  (change)="applyFilters()">
            <option value="">All Status</option>
            <option value="Successful">Successful</option>
            <option value="Pending">Pending</option>
          </select>

          <select class="border p-2 rounded w-full sm:w-40"
                  [(ngModel)]="filterMode"
                  (change)="applyFilters()">
            <option value="">All Modes</option>
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="None">None</option>
          </select>

        </div>

        <!-- DELIVERY HISTORY -->
        <div class="bg-white shadow rounded p-5">
          <h2 class="text-xl font-bold mb-4">Delivery History</h2>

          <!-- MOBILE CARD VIEW -->
          <div class="sm:hidden flex flex-col gap-4">

            <div *ngFor="let h of filteredHistory"
                 class="border rounded p-4 bg-gray-50">

              <p class="font-semibold text-lg">
                {{ h.date | date:'shortDate' }}
              </p>

              <p><strong>Amount:</strong> ₹{{ h.amount }}</p>

              <p>
                <strong>Status:</strong> 
                <span [class.text-green-600]="h.status === 'Successful'"
                      [class.text-yellow-600]="h.status === 'Pending'">
                  {{ h.status }}
                </span>
              </p>

              <p><strong>Payment:</strong> {{ h.paymentMode }}</p>
              <p><strong>Full Given:</strong> {{ h.fullGiven }}</p>
              <p><strong>Empty Returned:</strong> {{ h.emptyReturned }}</p>

              <p *ngIf="h.note" class="text-gray-600 italic text-sm mt-1">
                "{{ h.note }}"
              </p>

            </div>

          </div>

          <!-- DESKTOP TABLE -->
          <table class="hidden sm:table w-full border-collapse">
            <thead>
              <tr class="bg-gray-100 border-b">
                <th class="p-3 text-left">Date</th>
                <th class="p-3 text-left">Amount</th>
                <th class="p-3 text-left">Status</th>
                <th class="p-3 text-left">Mode</th>
                <th class="p-3 text-left">Full</th>
                <th class="p-3 text-left">Empty</th>
                <th class="p-3 text-left">Note</th>
              </tr>
            </thead>

            <tbody>
              <tr *ngFor="let h of filteredHistory" class="border-b hover:bg-gray-50">

                <td class="p-3">{{ h.date | date:'shortDate' }}</td>
                <td class="p-3">₹{{ h.amount }}</td>

                <td class="p-3">
                  <span class="font-semibold"
                        [class.text-green-600]="h.status === 'Successful'"
                        [class.text-yellow-600]="h.status === 'Pending'">
                    {{ h.status }}
                  </span>
                </td>

                <td class="p-3">{{ h.paymentMode }}</td>
                <td class="p-3">{{ h.fullGiven }}</td>
                <td class="p-3">{{ h.emptyReturned }}</td>
                <td class="p-3 text-gray-600 italic w-40">
                  {{ h.note }}
                </td>

              </tr>
            </tbody>
          </table>

          <div *ngIf="filteredHistory.length === 0"
               class="text-center py-4 text-gray-500">
            No records found.
          </div>

        </div>

        <!-- ACTION BUTTONS -->
        <div class="flex flex-col sm:flex-row justify-center gap-3 mt-6">
          <button class="bg-blue-600 text-white px-6 py-3 rounded-lg w-full sm:w-auto"
                  (click)="goToStartDelivery()">
            Start Delivery
          </button>

          <button class="bg-gray-500 text-white px-6 py-3 rounded-lg w-full sm:w-auto"
                  (click)="refresh()">
            Refresh
          </button>
        </div>

      </div>

      <!-- CUSTOMER NOT FOUND -->
      <div *ngIf="!loading && !customer" class="text-center text-red-600 text-lg">
        Customer not found.
      </div>

    </div>
  `
})
export class DeliveryDetailsComponent {

  customer: any = null;
  history: any[] = [];
  filteredHistory: any[] = [];

  loading = true;

  filterStatus = "";
  filterMode = "";

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: CustomerService
  ) {}

  ngOnInit() {
    this.loadCustomer();
  }

  // Load customer first
  loadCustomer() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading = true;

    this.api.getCustomer(id).subscribe({
      next: (c) => {
        c.outstanding ??= 0;
        c.pendingCylinders ??= 0;

        this.customer = c;
        this.loading = false;

        this.loadHistory(id);
      },
      error: () => {
        this.customer = null;
        this.loading = false;
      }
    });
  }

  // Load history
  loadHistory(id: number) {
    this.api.getDeliveries(id).subscribe({
      next: (h) => {
        this.history = h || [];
        this.applyFilters();
      }
    });
  }

  applyFilters() {
    this.filteredHistory = this.history.filter(h => {
      return (
        (!this.filterStatus || h.status === this.filterStatus) &&
        (!this.filterMode || h.paymentMode === this.filterMode)
      );
    });
  }

  goToStartDelivery() {
    this.router.navigate(['/start-delivery', this.customer.id]);
  }

  refresh() {
    this.loadCustomer();
  }
}
