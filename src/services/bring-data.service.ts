import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class BringDataService {
  private apiUrl =
    'https://openweather43.p.rapidapi.com/weather?appid=da0f9c8d90bde7e619c3ec47766a42f4&';
  private headers = new HttpHeaders({
    'x-rapidapi-key': '058668e269msh24ae76526bd471fp18dd9cjsn236b4541edfe',
    'x-rapidapi-host': 'openweather43.p.rapidapi.com',
  });

  constructor(private http: HttpClient) {}
  bringweatherdeg(city: string): Observable<any> {
    const url = `${this.apiUrl}q=${encodeURIComponent(city)}&units=standard`;
    return this.http.get(url, { headers: this.headers });
  }
  bringFiveDaysForecast(city: string): Observable<any> {
    const url = `https://openweather43.p.rapidapi.com/forecast?appid=da0f9c8d90bde7e619c3ec47766a42f4&units=standard&q=${encodeURIComponent(
      city
    )}`;
    return this.http.get(url, { headers: this.headers });
  }
}
