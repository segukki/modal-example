import { Component } from '@angular/core';
import { ParentComponent } from "./parent/parent";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [ParentComponent]
})
export class AppComponent {
  title = 'modal-example';
}
