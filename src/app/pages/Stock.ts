import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockService } from '../../services/stock.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-xl mx-auto p-6 bg-white shadow rounded">

      <h1 class="text-2xl font-bold mb-4">Stock Management</h1>

      <div *ngIf="stock">

        <div class="space-y-4">

          <div class="flex justify-between bg-gray-100 p-3 rounded">
            <span>Full Cylinders</span>
            <span class="font-bold">{{ stock.full }}</span>
          </div>

          <div class="flex justify-between bg-gray-100 p-3 rounded">
            <span>Empty Cylinders</span>
            <span class="font-bold">{{ stock.empty }}</span>
          </div>

          <div class="flex justify-between bg-gray-100 p-3 rounded">
            <span>Defective Cylinders</span>
            <span class="font-bold">{{ stock.defective }}</span>
          </div>

        </div>

        <h2 class="text-xl font-bold mt-6 mb-2">Adjust Stock</h2>

        <div class="space-y-4">

          <label>Full</label>
          <input type="number" [(ngModel)]="stock.full" class="border p-2 w-full rounded">

          <label>Empty</label>
          <input type="number" [(ngModel)]="stock.empty" class="border p-2 w-full rounded">

          <label>Defective</label>
          <input type="number" [(ngModel)]="stock.defective" class="border p-2 w-full rounded">
        </div>

        <button class="bg-blue-600 text-white w-full mt-4 p-3 rounded"
                (click)="save()">
          Save Stock
        </button>

      </div>

      <div *ngIf="!stock" class="text-center text-gray-400">Loading...</div>

    </div>
  `
})
export class StockComponent {

  stock: any = null;

  constructor(private api: StockService) {}

  ngOnInit() {
    this.api.getStock().subscribe(s => this.stock = s);
  }

  save() {
    this.api.updateStock(this.stock).subscribe(() => {
      alert("Stock Updated!");
    });
  }
}
