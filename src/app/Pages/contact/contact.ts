import { Component } from '@angular/core';
import { EnglishOnly } from '../../Shared/Directive/english-only';
import { NumbersOnly } from '../../Shared/Directive/numbers-only';

@Component({
  imports: [EnglishOnly, NumbersOnly],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {}
