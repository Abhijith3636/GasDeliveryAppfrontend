import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerService } from '../services/customer.service';

@Component({
  selector: 'app-start-delivery',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-xl mx-auto p-4 sm:p-6 bg-white shadow rounded">

      <!-- TITLE -->
      <h1 class="text-2xl font-bold mb-4">Start Delivery</h1>

      <!-- CUSTOMER INFO -->
      <div *ngIf="customer" class="mb-6 bg-gray-50 p-4 rounded border">
        <p><strong>Customer:</strong> {{ customer.shopName }}</p>
        <p><strong>Phone:</strong> {{ customer.phone }}</p>
        <p><strong>Address:</strong> {{ customer.address }}</p>
      </div>

      <!-- FORM -->
      <div class="space-y-4">

        <!-- FULL GIVEN -->
        <div>
          <label class="font-semibold">Full Cylinders Given</label>
          <input type="number" min="0"
                 class="border p-2 w-full rounded"
                 [(ngModel)]="fullGiven">
        </div>

        <!-- EMPTY RETURNED -->
        <div>
          <label class="font-semibold">Empty Cylinders Returned</label>
          <input type="number" min="0"
                 class="border p-2 w-full rounded"
                 [(ngModel)]="emptyReturned">
        </div>

        <!-- AMOUNT -->
        <div>
          <label class="font-semibold">Amount (₹)</label>
          <input type="number" min="0"
                 class="border p-2 w-full rounded"
                 [(ngModel)]="amount">
        </div>

        <!-- STATUS -->
        <div>
          <label class="font-semibold">Payment Status</label>
          <select class="border p-2 w-full rounded"
                  [(ngModel)]="status"
                  (change)="onStatusChange()">
            <option value="Successful">Successful</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <!-- PAYMENT MODE -->
        <div>
          <label class="font-semibold">Payment Mode</label>
          <select class="border p-2 w-full rounded"
                  [(ngModel)]="paymentMode"
                  (change)="onPaymentModeChange()"
                  [disabled]="status === 'Pending'">
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="None">None</option>
          </select>
        </div>

        <!-- UPI QR CODE -->
        <div *ngIf="paymentMode === 'UPI' && status === 'Successful'" class="text-center">
          <p class="font-semibold">Scan to pay</p>
          <img src="download.png"
               alt="UPI QR"
               class="w-48 mx-auto mt-3 border rounded shadow">
        </div>

        <!-- NOTE -->
        <div>
          <label class="font-semibold">Note (optional)</label>
          <textarea class="border p-2 w-full rounded"
                    rows="2"
                    [(ngModel)]="note"
                    placeholder="Special instruction..."></textarea>
        </div>

      </div>

      <!-- SAVE BUTTON -->
      <button (click)="saveDelivery()"
              class="bg-blue-600 text-white mt-6 px-6 py-3 w-full rounded-lg text-lg hover:bg-blue-700">
        Save Delivery
      </button>

      <!-- CANCEL -->
      <button (click)="back()"
              class="bg-gray-500 text-white mt-3 px-6 py-2 w-full rounded-lg hover:bg-gray-600">
        Cancel
      </button>

    </div>
  `
})
export class StartDeliveryComponent {

  customer: any = null;

  fullGiven = 0;
  emptyReturned = 0;
  amount = 0;
  status = "Successful";
  paymentMode = "Cash";
  note = "";

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: CustomerService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getCustomer(id).subscribe({
      next: (res) => this.customer = res
    });
  }

  // PAYMENT STATUS CHANGE
  onStatusChange() {
    if (this.status === "Pending") {
      this.paymentMode = "None";
    } else {
      this.paymentMode = "Cash"; // Reset
    }
  }

  onPaymentModeChange() {
    // nothing extra yet
  }

  // SAVE DELIVERY
  saveDelivery() {

    // VALIDATIONS
    if (this.fullGiven < 0 || this.emptyReturned < 0 || this.amount < 0) {
      alert("Values cannot be negative!");
      return;
    }

    if (this.status === "Successful" && this.amount <= 0) {
      alert("Amount is required for successful payment.");
      return;
    }

    const delivery = {
      customerId: this.customer.id,
      date: new Date().toISOString(),
      amount: this.amount,
      status: this.status,
      paymentMode: this.paymentMode,
      fullGiven: this.fullGiven,
      emptyReturned: this.emptyReturned,
      note: this.note
    };

    this.api.addDelivery(delivery).subscribe({
      next: () => {

        let updated = { ...this.customer };

        // Update pending cylinders
        updated.pendingCylinders += (this.fullGiven - this.emptyReturned);

        // Update outstanding
        if (this.status === "Pending") {
          updated.outstanding += this.amount;
        }

        this.api.updateCustomer(updated.id, updated).subscribe({
          next: () => {
            alert("Delivery saved!");
            this.router.navigate(['/delivery', updated.id]);
          }
        });

      }
    });
  }

  back() {
    if (this.customer)
      this.router.navigate(['/delivery', this.customer.id]);
  }
}
