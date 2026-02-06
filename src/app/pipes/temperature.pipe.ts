import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temperature',
  standalone: false
})
export class TemperaturePipe implements PipeTransform {

  transform(value: number, unit:'c'|'f'='c'): string {
if(value==null) return ''
if(unit==='c'){
  return (value - 273.15).toFixed(1)+' °C'
}else if(unit==='f'){
         return ((value - 273.15) * 9/5 + 32).toFixed(1) + ' °F';

}
return value.toString()
}

}
