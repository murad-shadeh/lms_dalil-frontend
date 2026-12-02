import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Layout/header/header';
import { Footer } from './Layout/footer/footer';
import { FormsModule } from '@angular/forms';
import { Home } from './Pages/home/home';
import { Features } from './Pages/features/features';
import { About } from './Pages/about/about';
import { Pricing } from './Pages/pricing/pricing';
import { Contact } from './Pages/contact/contact';

@Component({
  imports: [RouterOutlet, Header, Footer, FormsModule, Home, Features, About, Pricing, Contact],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // protected readonly title = signal('Dalil_Academy_LMS');
  course: string = 'Angular';
  stdName: string = 'Murad';
  // age: number = 20;
  salary: number = 7000;
  email: string = 'murad@example.com';
  // --------------------
  isDisabled: boolean = false;
  imgUrl: string = 'assets/img/logo/logo.svg';

  // ---------------------
  clickCount: number = 0;

  handleCount() {
    this.clickCount++;
  }
  //

  handleChange(value: any) {
    // const inputElement = event.target as HTMLInputElement;
    // this.course = inputElement.value;

    console.log(value);
    if (value.length > 15) alert('Please stop typing.');
  }
  // reset data
  clear(): void {
    this.course = '';
    this.stdName = '';
    this.salary = 0;
    this.email = '';
  }
}
