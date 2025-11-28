import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user: any = {};

  register() {
    console.log('User registered:', this.user);
    alert('Account created successfully!');
    this.user = {};
  }
}
