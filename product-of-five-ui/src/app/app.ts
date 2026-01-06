import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NumberCheckerComponent } from './components/number-checker/number-checker';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, NumberCheckerComponent],
  template: `
    <app-number-checker></app-number-checker>
  `
})
export class AppComponent {}
