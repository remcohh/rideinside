import {Component, OnInit, NgZone} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {BikeService} from '../services/bike.service';
import {TcxService} from '../services/tcx.service';
import {RegistrationService} from '../services/registration.service';
import {StorageService} from '../services/storage.service';
import {convertHMS} from '../../lib/time-date-helpers';
import {PerformanceData} from '../../models/performance-data';
import {DomSanitizer, SafeUrl} from '@angular/platform-browser';
import {Observable} from "rxjs";


@Component({
  selector: 'app-folder',
  templateUrl: './ride.page.html',
  styleUrls: ['./ride.page.scss'],
})
export class RidePage implements OnInit {
  public folder: string;
  performanceData: PerformanceData = {power: 0, cadence: 0};
  time = '00:00:00';
  subscription;
  title: string;
  downloadUrl: SafeUrl;

  constructor(
    private activatedRoute: ActivatedRoute,
    private bikeService: BikeService,
    private registration: RegistrationService,
    private storage: StorageService,
    private tcxService: TcxService,
    private sanitizer: DomSanitizer
  ) {
  }

  ngOnInit() {
    this.bikeService.performanceData.subscribe((pd) => {
      this.performanceData = pd;
    });
  }

  connect() {
    this.bikeService.connect();
  }

  start() {
    const now = new Date();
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
        let dataPoint = {time: now.setSeconds(now.getSeconds() + 1)};
        dataPoint['power'] = this.performanceData.power;
        dataPoint['cadence'] = this.performanceData.cadence;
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
    this.subscription.unsubscribe();
    const rides = await this.storage.get('rides');
    const lastRide = rides.pop();
    const dataPoints = await this.storage.get(lastRide);
    const xml = this.tcxService.createTcx(dataPoints);
    const parts = [
      new Blob([xml], {
        type: 'text/plain'
      }),

    ];
    const file = new File(parts, 'ride.tcx', {
      lastModified: 0,
      type: "text/plain"
    });
    const fr = new FileReader();
    fr.onload = (evt) => {
      this.downloadUrl =  this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(file));
    };
    fr.readAsText(file);
  }
}
