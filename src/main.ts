import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { AppRoutingModule} from './app/app-routing.module';

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
