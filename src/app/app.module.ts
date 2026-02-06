import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { WeatherComponent } from '../components/weather/weather.component';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TemperaturePipe } from './pipes/temperature.pipe';
@NgModule({
  declarations: [AppComponent, WeatherComponent, TemperaturePipe],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule,RouterModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
