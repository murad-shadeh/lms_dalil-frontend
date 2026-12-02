import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appEnglishOnly]',
})
export class EnglishOnly {
  // -- Driectives Lab --
  private readonly allowedCharRegex = /^[a-zA-Z0-9 .,\-_@]$/;
  private readonly disallowedGlobalRegex = /[^a-zA-Z0-9 .,\-_@]/g;

  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    // Allow Ctrl/Cmd shortcuts (A, C, V, X, Z)
    if (event.ctrlKey || event.metaKey) {
      return;
    }
    // Allow navigation and editing keys
    const navigationKeys = [
      'Backspace',
      'Delete',
      'Tab',
      'Enter',
      'Escape',
      'ArrowLeft',
      'ArrowRight',
      'ArrowUp',
      'ArrowDown',
      'Home',
      'End',
    ];
    if (navigationKeys.includes(event.key)) {
      return;
    }
    // Block unsupported characters
    if (!this.allowedCharRegex.test(event.key)) {
      event.preventDefault();
    }
  }
  // Clean pasted or auto-filled text without needing ElementRef
  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement | HTMLTextAreaElement;
    const cleanedValue = input.value.replace(this.disallowedGlobalRegex, '');
    if (input.value !== cleanedValue) {
      input.value = cleanedValue;
      input.dispatchEvent(new Event('input'));
    }
  }
}
