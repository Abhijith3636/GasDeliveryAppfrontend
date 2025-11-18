import { Routes } from '@angular/router';
import { LayoutComponent } from '../Layout/layout.component';
import { CustomersComponent } from './pages/customer';
import { DashboardComponent } from './pages/dashboard.component';
// import { EmployeesComponent } from './pages/employees/employees.component';
import { DeliveryDetailsComponent } from './pages/delivery-details.component';
import {CustomerFormComponent}  from '../components/add-customer.component';
import { StartDeliveryComponent } from '../components/start-delivery.component';
import { StockComponent } from './pages/Stock';


export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    data: { title: 'Dashboard' }
  },
  {
    path: 'customers',
    component: CustomersComponent,
    data: { title: 'Customers' }
  },
  {
  path: 'delivery/:id',
  component: DeliveryDetailsComponent,
  data: { title: 'Delivery Details' }
},
{
  path: 'start-delivery/:id',
  component: StartDeliveryComponent,
  data: { title: 'Start Delivery' }
},

  {
  path: 'customer-form',
  component: CustomerFormComponent,
    data: { title: 'Add Customer' }
},

{
  path: 'customer-form/:id',
  component: CustomerFormComponent,
    data: { title: 'Edit Customer' }
},
{ path: "stock", component: StockComponent }


];

