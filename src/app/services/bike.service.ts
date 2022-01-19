import {Injectable} from '@angular/core';
import {indoorBikeData} from '../../lib/indoor-bike-data.js';
import {BehaviorSubject} from 'rxjs';
import type {PerformanceData} from '../../models/performance-data';
import { filters } from '../../configuration/bluetooth';


@Injectable({
  providedIn: 'root',
})
export class BikeService {
  initialPerformanceData: PerformanceData = {power: 0, cadence: 0};
  performanceDataSource = new BehaviorSubject(this.initialPerformanceData);
  performanceData = this.performanceDataSource.asObservable();

  constructor() {}

  connect() {
    console.log('Connecting to bike');
    const mobileNavigatorObject: any = window.navigator;
    mobileNavigatorObject.bluetooth.requestDevice(filters)
      .then(device => device.gatt.connect())
      .then(server => server.getPrimaryService('00001826-0000-1000-8000-00805f9b34fb'))
      .then(service => service.getCharacteristic('00002ad2-0000-1000-8000-00805f9b34fb'))
      .then(characteristic => {
        characteristic.startNotifications()
          .then((c) => {
            c.addEventListener(
              'characteristicvaluechanged',
              (v) => {
                console.log('Sending new value', v.srcElement.value);
                this.performanceDataSource.next(indoorBikeData.decode(v.target.value));
              }
            );
          })
          .catch(error => console.error(error.code, error.name, error.message));
      });
  }
}
