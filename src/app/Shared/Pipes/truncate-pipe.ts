import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
})
export class TruncatePipe implements PipeTransform {
  transform(value: string | null, limit: number = 50): string {
    if (!value) return '';

    if (value.length > limit) return value.slice(0, limit) + '...';
    return value;
  }
}
