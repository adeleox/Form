import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterComponent } from './register/register.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RegisterComponent],
  template: `
    <div class="app-container">
      <h1>{{title}}</h1>
      <app-register></app-register>
    </div>
  `,
  styleUrl: './app.css'
})
export class App {
  title = 'Registration Form';
}
