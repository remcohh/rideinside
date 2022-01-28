import {Component, OnDestroy, OnInit, Renderer2} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {BluetoothService} from '../services/bluetooth.service';
import {TcxService} from '../services/tcx.service';
import {RegistrationService} from '../services/registration.service';
import {StorageService} from '../services/storage.service';
import {convertHMS} from '../../lib/time-date-helpers';
import {PerformanceData} from '../../models/performance-data';
import {HeartRateData} from '../../models/heart-rate-data';
import {DomSanitizer, SafeUrl} from '@angular/platform-browser';
import {StravaService} from '../services/strava.service';
import {AlertController} from '@ionic/angular';
import {Observable} from 'rxjs';


@Component({
  selector: 'app-folder',
  templateUrl: './ride.page.html',
  styleUrls: ['./ride.page.scss'],
})
export class RidePage implements OnInit, OnDestroy {
  public folder: string;
  performanceData: PerformanceData = {power: 0, cadence: 0, speed: 0};
  heartRateData: HeartRateData = {heartRate: 0};
  time = '00:00:00';
  lapTime = '00:00:00';
  elapsedTimeSubscription;
  powerDataSubscription;
  heartRateSubscription;
  title: string;
  downloadUrl: SafeUrl;
  hasStravaToken: boolean;
  started;
  ride = [];
  performanceData$: Observable<PerformanceData>;
  heartRateData$: Observable<HeartRateData>;

  constructor(
    private activatedRoute: ActivatedRoute,
    private bluetoothService: BluetoothService,
    private registration: RegistrationService,
    private storage: StorageService,
    private tcxService: TcxService,
    private sanitizer:  DomSanitizer,
    private strava: StravaService,
    private renderer: Renderer2,
    public alertController: AlertController
  ) {
  }

  ngOnInit() {
    this.listenToElapsedTime();
    this.listenToPerformance();
    this.listenToHr();
    this.started = this.registration.started;
    window.onload = () => {
      this.storage.get('dark_mode').then((dm) => {
          if (dm) {
            this.renderer.addClass(document.body, 'dark');
          }
          ;
        }
      );
    };
  }

  ngOnDestroy() {
    this.elapsedTimeSubscription?.unsubscribe();
    this.powerDataSubscription?.unsubscribe();
    this.heartRateSubscription?.unsubscribe();
  }

  connectBike() {
    this.bluetoothService.connectBike();
  }

  connectHr() {
    this.bluetoothService.connectHr();
  }

  start() {
    this.registration.resetLaps();
    this.registration.timerSubscription?.unsubscribe();
    this.registration.start(this.storage, this.performanceData$, this.heartRateData$);
    this.registration.started = true;
    this.listenToElapsedTime();
  }

  async lap(){
    this.registration.registerLap();
    const alertTxt = `Lap ${this.registration.lap - 1}, time: ${this.lapTime}`;
    const alert = await this.createAlert('Lap', '', alertTxt);
    await alert.present();
    setTimeout(()=>{ alert.dismiss(); }, 3000);
  }

  listenToElapsedTime() {
    this.elapsedTimeSubscription = this.registration.secondsStream?.subscribe(
      (s) => {
        this.time = convertHMS(s);
        this.lapTime = convertHMS(s - this.registration.totalFinishedLapSeconds);
      }
    );
  }

  listenToPerformance() {
    this.performanceData$ = this.bluetoothService.performanceData;
    this.powerDataSubscription = this.performanceData$.subscribe((pd) => {
      this.performanceData = pd;
    });
  }

  listenToHr() {
    this.heartRateData$ = this.bluetoothService.heartRateData;
    this.heartRateSubscription = this.heartRateData$.subscribe((hr) => {
      this.heartRateData = hr;
    });
  }

  async stop() {
    this.registration.started = false;
    this.registration.totalFinishedLapSeconds = 0;
    this.elapsedTimeSubscription?.unsubscribe();
    await this.storage.set(this.registration.title, this.registration.ride);
    const res = await this.storage.get(this.registration.title);
    console.log('Registered ride result', res);
    this.storage.get('access_token').then((t) => (this.hasStravaToken = t));
    // proactive token refresh
    if(this.hasStravaToken){
      const refreshToken = await this.storage.get('refresh_token');
      if (!await this.strava.tokenValid()) {
        await this.strava.getAccessToken({refresh_token: refreshToken, grant_type: 'refresh_token'});
      }
    }
  }

  async upload() {
    const alert = await this.createAlert('Uploading to strava', '', 'Uploading in progress');
    await alert.present();
    const rides = await this.storage.get('rides');
    const lastRide = rides.pop();
    const dataPoints = await this.storage.get(lastRide);
    const tcx = this.tcxService.createTcx(dataPoints);
    await this.strava.uploadActivity(tcx);
    alert.message = 'Your ride is uploaded to strava. Enjoy!';
    alert.buttons = ['OK'];
  }

  async createAlert(header, subHeader, message, buttons = []) {
    return (this.alertController.create({cssClass: 'my-custom-class', header, subHeader, message, buttons}));
  }
}
