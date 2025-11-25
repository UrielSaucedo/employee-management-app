import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { EmplyeeTableComponent } from './emplyee-table/emplyee-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EmplyeeTableComponent, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'employee-managmenet-app';
}
