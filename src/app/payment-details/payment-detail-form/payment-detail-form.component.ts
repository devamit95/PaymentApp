import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment-detail-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './payment-detail-form.component.html',
  styles: ``
})
export class PaymentDetailFormComponent {
  constructor(public service: PaymentDetailService) { }

  onSubmit(form: NgForm) {
    this.service.postPaymentDetail()
      .subscribe({
        next: res => {
          form.resetForm();
          this.service.refreshList();
        },
        error: err => {
          console.error('Error saving payment detail:', err);
        }
      });
  }
}
