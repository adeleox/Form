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
    gender: '',
    phone: ''
  };

  showPassword = false;
  submitted = false;
  nameError = '';
  emailError = '';

  constructor() {
    // Load saved form data if it exists
    const savedData = localStorage.getItem('formData');
    if (savedData) {
      this.user = JSON.parse(savedData);
    }
  }

  validateName(nameInput: NgModel) {
    if (nameInput.value?.toLowerCase() === 'adele') {
      this.nameError = "THAT'S MY NAME!";
      nameInput.control.setErrors({ 'forbidden': true });
    } else {
      this.nameError = '';
    }
  }

  validateEmail(emailInput: NgModel) {
    const email = emailInput.value?.toLowerCase();
    const blockedDomains = ['temp.com', 'temporary.com', 'fake.com'];

    if (email && blockedDomains.some(domain => email.endsWith(domain))) {
      this.emailError = "This email domain is not allowed";
      emailInput.control.setErrors({ 'invalidDomain': true });
    } else {
      this.emailError = '';
      if (emailInput.control.errors?.['invalidDomain']) {
        const { invalidDomain, ...errors } = emailInput.control.errors;
        emailInput.control.setErrors(Object.keys(errors).length ? errors : null);
      }
    }
  }

  validatePhone(phoneInput: NgModel) {
    const phoneRegex = /^(\+972|0)([23489]|5[0-689]|7[246789])-?\d{7}$/;
    if (phoneInput.value && !phoneRegex.test(phoneInput.value)) {
      phoneInput.control.setErrors({ 'invalidPhone': true });
    } else {
      phoneInput.control.setErrors(null);
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  submitForm() {
    this.submitted = true;
    // Save to localStorage
    localStorage.setItem('formData', JSON.stringify(this.user));
  }

  resetForm() {
    this.user = {
      name: '',
      email: '',
      password: '',
      gender: '',
      phone: ''
    };
    this.submitted = false;
    this.nameError = '';
    this.emailError = '';
    localStorage.removeItem('formData');
  }
}
