import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable, timer} from 'rxjs';
import {convertHMS} from "../../lib/time-date-helpers";
import {PerformanceData} from "../../models/performance-data";
import {HeartRateData} from "../../models/heart-rate-data";


@Injectable({
  providedIn: 'root',
})
export class RegistrationService {
  elapsed: Observable<number>;
  ride: any[];
  title;
  startTime;
  startSeconds;
  storage;
  lap = 1;
  performanceData: PerformanceData;
  performanceData$: Observable<PerformanceData>;
  heartRateData: HeartRateData;
  heartRateData$: Observable<HeartRateData>;
  started = false;
  secondsStream;
  seconds: number;
  lapSeconds: number[] = [];
  totalFinishedLapSeconds = 0;
  timerSubscription;

  constructor() {
  }

  start(storage, performanceDataStream, heartRateDataStream){
    console.log("start registraton")
    this.started = true;
    this.storage = storage;
    this.elapsed = timer(this.seconds,1000);
    this.performanceData$ = performanceDataStream;
    this.heartRateData$ = heartRateDataStream;
    this.ride = [];
    this.startTime = new Date();
    this.lap = 1;
    this.registerRide();
    this.listenToPerformanceData();
    this.listenToHeartRateData();
    this.storeDatapoints();
    this.seconds = 0;
    this.secondsStream = new BehaviorSubject(0);
  }

  registerLap(){
    this.lap += 1;
    this.lapSeconds.push(this.seconds);
    this.totalFinishedLapSeconds = this.seconds;
  }

  resetLaps(){
    this.lap = 1;
  }

  listenToPerformanceData(){
    this.performanceData$.subscribe((pd) => {
      this.performanceData = pd;
    });
  }

  listenToHeartRateData(){
    this.heartRateData$.subscribe((hr) => {
      this.heartRateData = hr;
    });
  }

  registerRide(){
    this.title = `ride-${this.startTime.toISOString()}`;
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
  }

  storeDatapoints(){
    this.timerSubscription = this.elapsed.subscribe(
      (s) => {
        this.seconds = s;
        this.secondsStream.next(this.seconds);
        const dataPoint = {
          time: this.startTime.setSeconds(this.startTime.getSeconds() + 1),
          ...this.performanceData,
          ...this.heartRateData
        };
        if (Array.isArray(this.ride[this.lap - 1])) {
          this.ride[this.lap - 1].push(dataPoint);
        } else {
          this.ride[this.lap - 1] = [dataPoint];
        }
      }
    );
 }
}
