import {Component, OnInit, Renderer2  } from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {BikeService} from '../services/bike.service';
import {TcxService} from '../services/tcx.service';
import {RegistrationService} from '../services/registration.service';
import {StorageService} from '../services/storage.service';
import {convertHMS} from '../../lib/time-date-helpers';
import {PerformanceData} from '../../models/performance-data';
import {DomSanitizer, SafeUrl} from '@angular/platform-browser';
import { StravaService} from '../services/strava.service';

@Component({
  selector: 'app-folder',
  templateUrl: './ride.page.html',
  styleUrls: ['./ride.page.scss'],
})
export class RidePage implements OnInit {
  public folder: string;
  performanceData: PerformanceData = {power: 0, cadence: 0, speed: 0};
  time = '00:00:00';
  subscription;
  title: string;
  downloadUrl: SafeUrl;
  hasStravaToken: boolean;
  started = false;

  constructor(
    private activatedRoute: ActivatedRoute,
    private bikeService: BikeService,
    private registration: RegistrationService,
    private storage: StorageService,
    private tcxService: TcxService,
    private sanitizer: DomSanitizer,
    private strava: StravaService,
    private renderer: Renderer2
  ) {
  }

  ngOnInit() {
    this.bikeService.performanceData.subscribe((pd) => {
      this.performanceData = pd;
    });
    window.onload = ()=>{
      this.storage.get('dark_mode').then((dm)=>{
        if(dm) { this.renderer.addClass(document.body, 'dark'); };
        }
      );
    };
  }

  connect() {
    this.bikeService.connect();
  }

  start() {
    const now = new Date();
    this.started = true;
    this.title = `ride-${now.toISOString()}`;
    this.storage.get('rides').then((r) => {
      let rides = [];
      if (Array.isArray(r)) {
        r.push(this.title);
        rides = r;
      } else {
        rides = [this.title];
      }
      this.storage.set('rides', rides);
    });
    this.subscription?.unsubscribe();
    this.registration.start();
    this.subscription = this.registration.elapsed.subscribe(
      (s) => {
        const dataPoint = {time: now.setSeconds(now.getSeconds() + 1), ...this.performanceData};
        this.storage.get(this.title).then((rp) => {
          let ridePoints = [];
          if (Array.isArray(rp)) {
            rp.push(dataPoint);
            ridePoints = rp;
          } else {
            ridePoints = [dataPoint];
          }
          this.storage.set(this.title, ridePoints);
        });
        this.time = convertHMS(s);
      }
    );
  };

  async stop() {
    this.started = false;
    this.subscription.unsubscribe();
    this.storage.get('access_token').then((t)=>(this.hasStravaToken = t));
    const rides = await this.storage.get('rides');
    const lastRide = rides.pop();
    const dataPoints = await this.storage.get(lastRide);
    const xml = this.tcxService.createTcx(dataPoints);
    const blob = new Blob([xml], {type: 'text/plain'});
    const file = new File([blob], 'ride.tcx', {
      lastModified: 0,
      type: "text/plain"
    });
    const fr = new FileReader();
    fr.onload = (evt) => {
      this.downloadUrl =  this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(file));
    };
    fr.readAsText(file);
  }

  async upload() {
    // refresh token first if needed
    const refreshToken = await this.storage.get('refresh_token');
    if (!await this.strava.tokenValid()){
      await this.strava.getAccessToken({refresh_token: refreshToken, grant_type: 'refresh_token'});
    }
    const rides = await this.storage.get('rides');
    const lastRide = rides.pop();
    const dataPoints = await this.storage.get(lastRide);
    const tcx = this.tcxService.createTcx(dataPoints);
    await this.strava.uploadActivity(tcx);
  }
}
