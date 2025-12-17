import { Component, OnInit } from '@angular/core';
import { DataService } from '../data';
import { ModalComponent } from "../modal/modal";
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-parent',
  templateUrl: './parent.html',
  styleUrls: ['./parent.css'],
  imports: [ModalComponent, CommonModule]
})
export class ParentComponent implements OnInit {
  textMessages: string[] = [];
  isModalOpen: boolean = false; 

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.currentText.subscribe(text => {
      this.textMessages = text;
    });
  }

  openModal() {
    this.isModalOpen = true; 
  }

  closeModal() {
    this.isModalOpen = false; 
  }
}
