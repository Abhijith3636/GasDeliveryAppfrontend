import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  template: `
<div class="p-4 sm:p-6">

  <h1 class="text-3xl font-bold mb-6">Dashboard</h1>

  <!-- TOP SUMMARY -->
  <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">

    <div class="summary-card">
      <p class="label">Total Customers</p>
      <p class="value">{{ totalCustomers }}</p>
    </div>

    <div class="summary-card">
      <p class="label">Outstanding</p>
      <p class="value text-orange-600">₹{{ totalOutstanding }}</p>
    </div>

    <div class="summary-card">
      <p class="label">Pending Cylinders</p>
      <p class="value text-red-600">{{ totalPending }}</p>
    </div>

    <div class="summary-card">
      <p class="label">Today Deliveries</p>
      <p class="value">{{ todayDeliveries }}</p>
    </div>

    <div class="summary-card">
      <p class="label">Today Collection</p>
      <p class="value text-green-600">₹{{ todayCollection }}</p>
    </div>

  </div>

  <!-- DELIVERIES CHART -->
  <div class="chart-box">
    <h2 class="chart-title">Deliveries - Last 7 Days</h2>
    <div class="chart-wrapper">
      <canvas baseChart [data]="deliveriesChart" [type]="'line'"></canvas>
    </div>
  </div>

  <!-- COLLECTION CHART -->
  <div class="chart-box">
    <h2 class="chart-title">Collection - Last 7 Days</h2>
    <div class="chart-wrapper">
      <canvas baseChart [data]="collectionChart" [type]="'bar'"></canvas>
    </div>
  </div>

</div>
  `,
  styles: [`
.summary-card {
  @apply bg-white p-4 shadow rounded text-center;
}

.summary-card .label {
  @apply text-gray-500 text-sm;
}

.summary-card .value {
  @apply text-2xl font-bold;
}

/* CHART BOX */
.chart-box {
  @apply bg-white p-4 sm:p-6 shadow rounded mb-8;
}

.chart-title {
  @apply text-xl font-semibold mb-4;
}

/* Fix chart overflow */
.chart-wrapper {
  width: 100%;
  overflow-x: hidden;
}

canvas {
  max-width: 100% !important;
  height: auto !important;
  display: block !important;
}
  `]
})
export class DashboardComponent {

  totalCustomers = 0;
  totalOutstanding = 0;
  totalPending = 0;

  todayDeliveries = 0;
  todayCollection = 0;

  deliveriesChart: any = {
    labels: [],
    datasets: [
      {
        label: 'Deliveries',
        data: [],
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37,99,235,0.3)',
        tension: 0.3
      }
    ]
  };

  collectionChart: any = {
    labels: [],
    datasets: [
      {
        label: '₹ Collection',
        data: [],
        backgroundColor: '#10b981'
      }
    ]
  };

  constructor(private api: CustomerService) {}

  ngOnInit() {
    this.loadStats();
    this.loadChartData();

    setTimeout(() => window.dispatchEvent(new Event('resize')), 500);
  }

  loadStats() {
    this.api.getCustomers().subscribe(customers => {
      this.totalCustomers = customers.length;
      this.totalOutstanding = customers.reduce((a, c) => a + (c.outstanding || 0), 0);
      this.totalPending = customers.reduce((a, c) => a + (c.pendingCylinders || 0), 0);
    });

    this.api.getTodayDeliveries().subscribe(list => {
      this.todayDeliveries = list.length;
      this.todayCollection = list
        .filter(x => x.status === 'Successful')
        .reduce((sum, x) => sum + x.amount, 0);
    });
  }

  loadChartData() {
    this.api.getDeliveriesLast7Days().subscribe(data => {
      this.deliveriesChart.labels = data.map((x: any) => x.date);
      this.deliveriesChart.datasets[0].data = data.map((x: any) => x.count);

      this.collectionChart.labels = data.map((x: any) => x.date);
      this.collectionChart.datasets[0].data = data.map((x: any) => x.collection);

      setTimeout(() => window.dispatchEvent(new Event('resize')), 300);
    });
  }
}
