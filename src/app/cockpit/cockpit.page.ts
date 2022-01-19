import { Component, OnInit, NgZone } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BikeService} from '../services/bike.service';
import { TcxService } from '../services/tcx.service';
import { indoorBikeData } from '../../lib/indoor-bike-data.js';
import { PerformanceData} from '../../models/performance-data';


@Component({
  selector: 'app-folder',
  templateUrl: './cockpit.page.html',
  styleUrls: ['./cockpit.page.scss'],
})
export class CockpitPage implements OnInit {
  public folder: string;
  performanceData: PerformanceData = {power: 0, cadence:0};

  constructor(
    private activatedRoute: ActivatedRoute,
    private bikeService: BikeService,
    private tcxService: TcxService,
    public zone: NgZone,
  ) { }

  ngOnInit() {
    this.folder = this.activatedRoute.snapshot.paramMap.get('id');
    this.bikeService.performanceData.subscribe((pd)=>{
      this.performanceData = pd;
    });
  }

  connect(){
    this.bikeService.connect();
  }

  upload(){
    this.tcxService.createTcx();
  }
}
