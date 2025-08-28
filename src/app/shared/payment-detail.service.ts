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
  formSubmitted: boolean = false;

  constructor(private http: HttpClient) {}

  // Method to fetch and refresh the list of payment details
  refreshList() {
    this.http.get<{data: PaymentDetail[]}>(this.url)
    .subscribe({
      next: result => {
        console.log(result);

        this.list = result.data;
      },
      error: err => { console.log(err) }
    })
  }

  postPaymentDetail() {
    return this.http.post(this.url, this.formData)
  }

  putPaymentDetail() {
    return this.http.put(this.url + '/' + this.formData.paymentDetailId, this.formData)
  }

  deletePaymentDetail(id: number) {
    return this.http.delete(this.url + '/' + id)
  }
}
