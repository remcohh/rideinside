import {Component, OnInit,} from '@angular/core';
import {Router} from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { StravaService} from '../services/strava.service';
import {StorageService} from '../services/storage.service';


@Component({
  selector: 'app-folder',
  templateUrl: './strava_auth.page.html',
  styleUrls: ['./strava_auth.page.scss'],
})
export class StravaAuthPage implements OnInit {
  constructor(
    private http: HttpClient,
    private router: Router,
    private storage: StorageService,
    private strava: StravaService
  ) {
  }

  async ionViewDidEnter() {
    await this.authorize();
  }

  async authorize(): Promise<void> {
    const code = this.getCodeFromUrl();
    if (!code) {
      await this.router.navigate(['/', 'settings']);
      return;
    }
    console.log("one time token", code);
    await this.strava.getAccessToken({code, grant_type: 'authorization_code' });
  }

  // FIXME: do proper url extraction
  getCodeFromUrl(): string {
    const query = window.location.search;
    if (!!query) {
      const urlParams = new URLSearchParams(query);
      return urlParams.get('code');
    }
  }

  ngOnInit() {
  }
}
