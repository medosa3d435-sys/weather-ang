import { Component, OnInit } from '@angular/core';
import { BringDataService } from '../../services/bring-data.service';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css'],
  standalone: false,
})
export class WeatherComponent implements OnInit {
  city: string = '';
  wind: any;
  weatherdata?: any;
  errormessage: string = '';
  lat: number = 0;
  lon: number = 0;
  daies?: any;
  constructor(private service: BringDataService) {}

  ngOnInit() {}
  weather() {
    this.errormessage = '';

    this.service.bringweatherdeg(this.city).subscribe({
      next: (data) => {
        this.weatherdata = data;
        console.log('الطقس الحالي:', this.weatherdata);

        const lat = data.coord?.lat;
        const lon = data.coord?.lon;

        if (lat != null && lon != null) {
          //  جلب توقعات الخمسة أيام
          this.service.bringFiveDaysForecast(this.city).subscribe({
            next: (forecastData) => {
              this.daies = forecastData;
              console.log('توقعات الخمسة أيام:', forecastData);
            },
            error: (err) => {
              console.error('خطأ في توقعات الخمسة أيام:', err);
              this.errormessage = 'تعذر جلب توقعات الخمسة أيام.';
            },
          });

          //  جلب بيانات الرياح

        } else {
          this.errormessage = 'تعذر الحصول على الإحداثيات.';
        }
      },
      error: (err) => {
        console.error('خطأ في الطقس الحالي:', err);
        this.errormessage = 'تعذر جلب الطقس الحالي. تحقق من اسم المدينة.';
      },
    });
  }
}
