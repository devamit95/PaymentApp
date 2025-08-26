import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { PaymentDetail } from './payment-detail.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentDetailService {

  url: string = environment.apiBaseUrl + "/PaymentDetail";
  list: PaymentDetail[] = [];
  formData: PaymentDetail = new PaymentDetail();

  constructor(private http: HttpClient) {}

  // Method to fetch and refresh the list of payment details
  refreshList() {
    this.http.get(this.url)
    .subscribe({
      next: result => {
        this.list = result as PaymentDetail[];
      },
      error: err => { console.log(err) }
    })
  }

  postPaymentDetail() {
    return this.http.post(this.url, this.formData)
  }
}
