import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
  standalone: false
})
export class DiscountPipe implements PipeTransform {
  transform(price: number, discountPercentage: number): number {
    if (!price) return 0;
    if (!discountPercentage || discountPercentage <= 0) return price;
    
    const discountAmount = (price * discountPercentage) / 100;
    return price - discountAmount;
  }
}
