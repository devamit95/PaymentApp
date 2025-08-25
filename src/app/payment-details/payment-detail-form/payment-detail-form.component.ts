import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { CommonModule } from '@angular/common';
import { info, log } from 'console';

@Component({
  selector: 'app-payment-detail-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './payment-detail-form.component.html',
  styles: ``
})
export class PaymentDetailFormComponent {
  constructor(public service: PaymentDetailService) { }

  onSubmit(form: NgForm, event: Event) {
    event.preventDefault(); // Prevent default form submission behavior
    if (form.valid) {
      this.service.postPaymentDetail().subscribe({
        next: result => {
          console.log('Payment detail saved successfully', result);
          form.resetForm();
          this.service.refreshList();
        },
        error: err => {
          console.error('Error saving payment detail', err);
        }
      });
    }
  }
}
