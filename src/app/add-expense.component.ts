import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from './expense.service';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form (ngSubmit)="onSubmit()" #f="ngForm" class="add-expense">
      <div>
        <label for="title">Title</label>
        <input id="title" name="title" [(ngModel)]="title" required />
      </div>

      <div>
        <label for="amount">Amount</label>
        <input id="amount" name="amount" type="number" step="0.01" [(ngModel)]="amount" required />
      </div>

      <div>
        <label for="date">Date</label>
        <input id="date" name="date" type="date" [(ngModel)]="date" required />
      </div>

      <div>
        <button type="submit" [disabled]="f.invalid">Add Expense</button>
      </div>
    </form>
  `
})
export class AddExpenseComponent {
  title = '';
  amount: number | null = null;
  date = '';

  constructor(private expService: ExpenseService) {}

  onSubmit() {
    if (!this.title || !this.amount || !this.date) return;

    this.expService.addExpense({ title: this.title, amount: Number(this.amount), date: new Date(this.date).toISOString() });

    this.title = '';
    this.amount = null;
    this.date = '';
  }
}
