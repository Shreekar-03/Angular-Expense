import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Expense } from './models/expense.model';
import { ExpenseService } from './expense.service';

@Component({
  selector: 'app-expense-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="item">
      <div class="left">
        <div class="title">{{ expense.title }}</div>
        <div class="date">{{ expense.date | date:'mediumDate' }}</div>
      </div>
      <div class="right">
        <div class="amount">{{ expense.amount | number:'1.2-2' }}</div>
        <button (click)="remove()">Delete</button>
      </div>
    </div>
  `
})
export class ExpenseItemComponent {
  @Input() expense!: Expense;

  constructor(private svc: ExpenseService) {}

  remove() {
    if (this.expense && this.expense.id) this.svc.removeExpense(this.expense.id);
  }
}
