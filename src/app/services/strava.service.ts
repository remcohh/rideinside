import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { HttpClient } from '@angular/common/http';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class StravaService {

  constructor(
    private storage: Storage,
    private router: Router,
    private http: HttpClient
  ) {}

  async getAccessToken(params) {
    this.http
      .post(`https://www.strava.com/api/v3/oauth/token`,
        {
          client_id: 4456,
          client_secret: 'f148ef280fb450832f95bfef9abbb26f5bce02cb',
          ... params
        }
      )
      .subscribe({
        next: (response: any) => {
          console.log("Response", response);
          this.storage.set('access_token', response.access_token);
          this.storage.set('refresh_token', response.refresh_token);
          this.storage.set('expires_at', response.expires_at);
          this.router.navigate(['/', 'ride']);
        },
        error: (e: any) => {
          console.warn(e.message || e);
          this.router.navigate(['/', 'settings']);
        },
      });
  }

  async uploadActivity(tcx) {
    const blob = new Blob([tcx], {type: 'text/plain'});
    const accessToken = await this.storage.get('access_token');
    const headers = {'Authorization': `Bearer ${accessToken}`};
    const formData = new FormData();
    formData.append('activity_type', 'virtualride');
    formData.append('name', 'Virtual ride');
    formData.append('data_type', 'tcx');
    formData.append('file', blob, 'ride.tcx');

    const response = await fetch('https://www.strava.com/api/v3/uploads', {
      method: 'POST',
      body: formData,
      headers
    });
    console.log("response", response);
  }

  async tokenValid(){
    const expires = await this.storage.get('expires_at');
    const now = Math.round(+new Date()/1000);
    return(expires - now > 60); // need one minute
  }
}
