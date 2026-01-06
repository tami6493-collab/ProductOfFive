import { Component } from '@angular/core';
import { NumberService, CheckResponse } from '../../services/number';
import { interval, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-number-checker',
  standalone: true,   
  imports: [CommonModule, FormsModule], 
  templateUrl: './number-checker.html',
  styleUrls: ['./number-checker.scss']
})
export class NumberCheckerComponent {

  input = '';
  result: boolean | null = null;
  countdown: number | null = null;
  private timerSub: Subscription | null = null;

  constructor(private numberService: NumberService, private cdr: ChangeDetectorRef) { }

  checkNumber() {
    this.result = null;

    this.numberService.checkNumber(this.input).subscribe({
      next: (response: CheckResponse) => {
        this.result = response.result;
        console.log('Result set in component:', this.result);
        this.countdown = null;
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status === 429) {
          const retryAfter = parseInt(err.headers.get('Retry-After') ?? '0', 10);
        console.log('retryAfter:', retryAfter);

          if (retryAfter > 0) {
            this.startCountdown(retryAfter);
            this.cdr.detectChanges();
          }
        }
      }
    });
  }

  private startCountdown(seconds: number) {
    this.countdown = seconds;
    this.timerSub?.unsubscribe();

    this.timerSub = interval(1000).subscribe(() => {
      if (this.countdown !== null) {
        this.countdown--;
        if (this.countdown <= 0) {
          this.timerSub?.unsubscribe();
          this.countdown = null;
        }
        this.cdr.detectChanges();
      }
    });
  }
}
