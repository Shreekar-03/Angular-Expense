import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from './expense.service';
import { ExpenseItemComponent } from './expense-item.component';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule, ExpenseItemComponent],
  template: `
    <div class="list-root">
      <div *ngIf="svc.expenses$ | async as items">
        <div *ngIf="items.length === 0">No expenses yet.</div>
        <div *ngFor="let e of items">
          <app-expense-item [expense]="e"></app-expense-item>
        </div>
      </div>
    </div>
  `,
})
export class ExpenseListComponent {
  constructor(public svc: ExpenseService) {}
}
