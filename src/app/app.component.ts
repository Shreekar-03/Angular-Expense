import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AddExpenseComponent } from './add-expense.component';
import { ExpenseListComponent } from './expense-list.component';
import { SummaryComponent } from './summary.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    AddExpenseComponent,
    ExpenseListComponent,
    SummaryComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'Expense Tracker';
}
