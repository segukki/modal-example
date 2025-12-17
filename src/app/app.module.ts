import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // Для ngModel

import { ModalComponent } from './modal/modal'; 
import { DataService } from './data'; 

@NgModule({
  declarations: [
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ModalComponent, 
  ],
  providers: [DataService], 
  bootstrap: [],
})
export class AppModule { }
