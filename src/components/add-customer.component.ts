import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerService } from '../services/customer.service';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-xl mx-auto p-4 sm:p-6 bg-white shadow rounded">

      <h1 class="text-2xl font-bold mb-6">
        {{ isEdit ? 'Edit Customer' : 'Add Customer' }}
      </h1>

      <!-- FORM -->
      <div *ngIf="customer" class="space-y-4">

        <!-- SHOP NAME -->
        <div>
          <label class="block font-semibold mb-1">Shop Name *</label>
          <input
            class="border p-2 w-full rounded"
            [(ngModel)]="customer.shopName"
            placeholder="Enter shop name"
          />
          <p *ngIf="submitted && !customer.shopName.trim()" class="text-red-600 text-sm">
            Shop name is required.
          </p>
        </div>

        <!-- PHONE -->
        <div>
          <label class="block font-semibold mb-1">Phone *</label>
          <input
            class="border p-2 w-full rounded"
            [(ngModel)]="customer.phone"
            placeholder="Phone number"
            maxlength="10"
            type="tel"
          />
          <p *ngIf="submitted && !isPhoneValid()" class="text-red-600 text-sm">
            Please enter a valid 10-digit phone number.
          </p>
        </div>

        <!-- ADDRESS -->
        <div>
          <label class="block font-semibold mb-1">Address *</label>
          <textarea
            class="border p-2 w-full rounded"
            rows="3"
            [(ngModel)]="customer.address"
            placeholder="Full address"
          ></textarea>
          <p *ngIf="submitted && !customer.address.trim()" class="text-red-600 text-sm">
            Address is required.
          </p>
        </div>

        <!-- ACTION BUTTONS -->
        <button
          (click)="save()"
          class="bg-blue-600 text-white w-full py-3 rounded-lg text-lg mt-6 hover:bg-blue-700"
        >
          {{ isEdit ? 'Update Customer' : 'Save Customer' }}
        </button>

        <button
          (click)="back()"
          class="bg-gray-500 text-white w-full py-2 rounded-lg mt-3 hover:bg-gray-600"
        >
          Cancel
        </button>

      </div>

      <div *ngIf="!customer" class="text-gray-500 text-center">
        Loading...
      </div>

    </div>
  `
})
export class CustomerFormComponent {

  isEdit = false;
  submitted = false;

  customer: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: CustomerService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEdit = true;
      this.loadCustomer(Number(id));
    } else {
      this.isEdit = false;
      this.customer = {
        shopName: "",
        phone: "",
        address: "",
        outstanding: 0,
        pendingCylinders: 0
      };
    }
  }

  loadCustomer(id: number) {
    this.api.getCustomer(id).subscribe({
      next: (res) => this.customer = res,
      error: () => alert("Could not load customer details!")
    });
  }

  // PHONE VALIDATION
  isPhoneValid() {
    return /^[0-9]{10}$/.test(this.customer.phone || "");
  }

  // SAVE CUSTOMER
  save() {
    this.submitted = true;

    if (!this.customer.shopName.trim() ||
        !this.customer.address.trim() ||
        !this.isPhoneValid()) {
      return;
    }

    if (this.isEdit) {
      this.api.updateCustomer(this.customer.id, this.customer).subscribe({
        next: () => {
          alert("Customer updated successfully!");
          this.back();
        },
        error: () => alert("Update failed!")
      });

    } else {

      const payload = { ...this.customer };
      delete payload.id;

      this.api.addCustomer(payload).subscribe({
        next: () => {
          alert("Customer added successfully!");
          this.back();
        },
        error: () => alert("Save failed!")
      });
    }
  }

  back() {
    this.router.navigate(['/customers']);
  }
}
