import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentDetailFormComponent } from "./payment-detail-form/payment-detail-form.component";
import { PaymentDetailService } from '../shared/payment-detail.service';
import { PaymentDetail } from '../shared/payment-detail.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-details',
  standalone: true,
  imports: [CommonModule, PaymentDetailFormComponent],
  templateUrl: './payment-details.component.html',
  styles: ``
})
export class PaymentDetailsComponent implements OnInit {
  constructor(public service: PaymentDetailService, public toastr: ToastrService) { }

  ngOnInit(): void {
    // Call the refreshList method when the component initializes
    this.service.refreshList();
  }

  populateForm(record: PaymentDetail) {
    this.service.formData = Object.assign({}, record);
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this record?')) {
      this.service.deletePaymentDetail(id)
        .subscribe({
          next: (res) => {
            this.service.refreshList();
            this.toastr.success('Deleted successfully', 'Payment Detail Register');
          },
          error: (err) => {
            console.error('Error deleting payment detail:', err);
          }
        });
    }
  }
}
