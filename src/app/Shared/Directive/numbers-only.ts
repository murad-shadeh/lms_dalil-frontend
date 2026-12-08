import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appNumbersOnly]',
  standalone: true,
})
export class NumbersOnly {
  private readonly allowedKeys = [
    'Backspace',
    'Delete',
    'Tab',
    'Escape',
    'Enter',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
    'Home',
    'End',
  ];

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    console.log('Key pressed:', event.key);
    if (this.allowedKeys.includes(event.key)) {
      return; // don't block anything here..
    }

    // supporting shortcuts like copy pasting..
    if (
      (event.ctrlKey || event.metaKey) &&
      ['a', 'c', 'v', 'x'].includes(event.key.toLowerCase())
    ) {
      return;
    }
    // only allowing nums 0-9
    if (!/^[0-9]$/.test(event.key)) {
      event.preventDefault();
    }
  }
  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    // only type number otherwise I won't allow
    const sanitized = input.value.replace(/[^0-9]/g, '');
    if (input.value !== sanitized) {
      input.value = sanitized;
      // connect the event
      input.dispatchEvent(new Event('input'));
    }
  }
}
