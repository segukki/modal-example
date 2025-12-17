import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private textSubject = new BehaviorSubject<string[]>([]);
  currentText = this.textSubject.asObservable();

  constructor() {}

  addText(text: string) {
    const currentText = this.textSubject.value;
    this.textSubject.next([...currentText, text]);
  }
}
