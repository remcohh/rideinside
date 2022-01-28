import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  @Input() performanceData;
  @Input() heartRateData;
  @Input() time;
  @Input() lapTime;
  @Input() started;
  @Output() timerStart: EventEmitter<any> = new EventEmitter();
  @Output() timerStop: EventEmitter<any> = new EventEmitter();
  @Output() timerLap: EventEmitter<any> = new EventEmitter();
  @Output() connectBike: EventEmitter<any> = new EventEmitter();
  @Output() connectHrm: EventEmitter<any> = new EventEmitter();
  @Output() timerUpload: EventEmitter<any> = new EventEmitter();

  connectBikeHandler(): void {this.connectBike.emit();}
  connectHrmHandler(): void {this.connectHrm.emit();}
  timerStartHandler(){this.timerStart.emit();}
  timerStopHandler(){this.timerStop.emit();}
  timerLapHandler(){this.timerLap.emit();}
  timerUploadHandler(){this.timerUpload.emit();}
}
