import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
//  this file is the entry point of the angular app. Responsible to run the root component, which is the app
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
