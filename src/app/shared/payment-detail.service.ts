import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { PaymentDetail } from './payment-detail.model';
import { Observable } from 'rxjs/internal/Observable';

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

  // Method to post payment detail
  postPaymentDetail(): Observable<PaymentDetail> {
    return this.http.post<PaymentDetail>(this.url, this.formData);
  }


}
