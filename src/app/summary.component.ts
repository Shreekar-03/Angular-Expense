import { Component } from '@angular/core';
import { ExpenseService } from './expense.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="summary">
      <div>Total Spent</div>
      <div class="total">{{ total | number : '1.2-2' }}</div>
    </div>
  `,
})
export class SummaryComponent {
  total = 0;

  constructor(private svc: ExpenseService) {
    // reactively update when expenses change
    this.svc.expenses$.subscribe(() => (this.total = this.svc.getTotal()));
    this.total = this.svc.getTotal();
  }
}
