import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user = {
    name: '',
    email: '',
    password: '',
    gender: ''
  };

  showPassword = false;
  submitted = false;
  nameError = '';

  validateName(nameInput: NgModel) {
    if (nameInput.value?.toLowerCase() === 'adele') {
      this.nameError = "THAT'S MY NAME!";
      nameInput.control.setErrors({ 'forbidden': true });
    } else {
      this.nameError = '';
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  submitForm() {
    this.submitted = true;
  }
}
