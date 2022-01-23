import {Injectable} from '@angular/core';
import {indoorBikeData} from '../../lib/indoor-bike-data.js';
import {heartRateMeasurement} from '../../lib/hearthrate-data.js';
import {BehaviorSubject} from 'rxjs';
import type {PerformanceData} from '../../models/performance-data';
import { services, characteristics, hrFilters, bikeFilters } from '../../configuration/bluetooth';
import {CycleCalculatorService} from './cycle-calculator.service';
import {HeartRateData} from "../../models/heart-rate-data";

@Injectable({
  providedIn: 'root',
})
export class BluetoothService {
  initialPerformanceData: PerformanceData = {power: 0, cadence: 0, speed: 0};
  initialHeartRateData: HeartRateData = {heartRate: 0};

  performanceDataSource = new BehaviorSubject(this.initialPerformanceData);
  performanceData = this.performanceDataSource.asObservable();

  heartRateDataSource = new BehaviorSubject(this.initialHeartRateData);
  heartRateData = this.heartRateDataSource.asObservable();

  constructor(private cycleCalculatorService: CycleCalculatorService) {}

  connectBike() {
    console.log('Connecting to bike');
    const mobileNavigatorObject: any = window.navigator;
    mobileNavigatorObject.bluetooth.requestDevice(bikeFilters)
      .then(device => device.gatt.connect())
      .then(server => server.getPrimaryService(services.fitnessMachine))
      .then(service => service.getCharacteristic(characteristics.indoorBikeData))
      .then(characteristic => {
        characteristic.startNotifications()
          .then((c) => {
            c.addEventListener(
              'characteristicvaluechanged',
              (v) => {
                const cycleData = indoorBikeData.decode(v.target.value);
                const speed = this.cycleCalculatorService.speedFromPower(cycleData.power)
                cycleData.speed = speed;
                this.performanceDataSource.next(cycleData);
              }
            );
          })
          .catch(error => console.error(error.code, error.name, error.message));
      });
  }

  connectHr() {
    console.log('Connecting to hr sensor');
    const mobileNavigatorObject: any = window.navigator;
    mobileNavigatorObject.bluetooth.requestDevice(hrFilters)
      .then(device => device.gatt.connect())
      .then(server => server.getPrimaryService(services.heartRate))
      .then(service => service.getCharacteristic(characteristics.heartRateMeasurement))
      .then(characteristic => {
        characteristic.startNotifications()
          .then((c) => {
            c.addEventListener(
              'characteristicvaluechanged',
              (v) => {
                const hrData = heartRateMeasurement.decode(v.target.value);
                console.log("hr reading", hrData);
                this.heartRateDataSource.next(hrData);
              }
            );
          })
          .catch(error => console.error(error.code, error.name, error.message));
      });
  }


}


