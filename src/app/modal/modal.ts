import { Component, Output, EventEmitter } from '@angular/core';
import { DataService } from '../data';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-modal',
  standalone: true,
  templateUrl: './modal.html',
  styleUrls: ['./modal.css'],
  imports: [FormsModule, CommonModule],
})
export class ModalComponent {
  inputText: string = '';

  @Output() close = new EventEmitter<void>();  
  constructor(private dataService: DataService) {}

  saveText() {
    this.dataService.addText(this.inputText);  
    this.inputText = '';  
    this.close.emit();  
  }

  cancel() {
    this.close.emit();  
  }
}