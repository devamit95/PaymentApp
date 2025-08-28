import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-detail-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './payment-detail-form.component.html',
  styles: ``
})
export class PaymentDetailFormComponent {
  constructor(public service: PaymentDetailService, public toastr: ToastrService) { }

  onSubmit(form: NgForm) {
    this.service.formSubmitted = true;
    if (form.valid) {
      if (this.service.formData.paymentDetailId == 0)
        this.insertRecord(form);
      else
        this.updateRecord(form);
    }
  }

  insertRecord(form: NgForm) {
    this.service.postPaymentDetail()
        .subscribe({
          next: res => {
            form.resetForm();
            this.service.refreshList();
            this.toastr.success('Created successfully', 'Payment Detail Register');
            this.service.formSubmitted = false;
          },
          error: err => {
            console.error('Error saving payment detail:', err);
          }
        });
  }

  updateRecord(form: NgForm) {
    this.service.putPaymentDetail()
        .subscribe({
          next: res => {
            form.resetForm();
            this.service.refreshList();
            this.toastr.success('Updated successfully', 'Payment Detail Register');
            this.service.formSubmitted = false;
          },
          error: err => {
            console.error('Error saving payment detail:', err);
          }
        });
  }

  clearForm(form: NgForm) {
    form.resetForm();
    this.service.formSubmitted = false;
  }
}
