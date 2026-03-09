import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideHttpClient, withFetch } from '@angular/common/http';

const updatedAppConfig = {
  ...appConfig,
  providers: [
    provideHttpClient(withFetch()), // Enable fetch for HttpClient
    ...(appConfig.providers || []), // Include any existing providers
  ],
};

bootstrapApplication(AppComponent, updatedAppConfig)
  .catch((err) => console.error(err));
