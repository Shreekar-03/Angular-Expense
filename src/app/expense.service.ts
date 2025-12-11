import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Expense } from './models/expense.model';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private _expenses = new BehaviorSubject<Expense[]>([]);
  readonly expenses$ = this._expenses.asObservable();

  constructor() {
    // Seed with a small example (optional)
    this._expenses.next([
      {
        id: this._id(),
        title: 'Coffee',
        amount: 3.5,
        date: new Date().toISOString(),
      },
    ]);
  }

  private _id() {
    return Math.random().toString(36).slice(2, 9);
  }

  addExpense(expense: Omit<Expense, 'id'>) {
    const newItem: Expense = { id: this._id(), ...expense };
    const cur = this._expenses.getValue();
    this._expenses.next([newItem, ...cur]);
  }

  removeExpense(id: string) {
    const cur = this._expenses.getValue();
    this._expenses.next(cur.filter((e) => e.id !== id));
  }

  getTotal(): number {
    return this._expenses
      .getValue()
      .reduce((s, e) => s + Number(e.amount || 0), 0);
  }
}
