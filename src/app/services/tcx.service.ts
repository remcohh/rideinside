import {Injectable} from '@angular/core';
import {
  TrainingCenterDatabase,
  Activity,
  ActivityLap,
  Track,
  TrackPoint,
  Position,
  HeartRateBpm,
  TrackPointExtensions,
  ActivityList,
  HeartRateInBeatsPerMinute,
} from 'tcx-builder';

@Injectable({
  providedIn: 'root',
})
export class TcxService {

  constructor() {
  }

  createTcx(tps) {
    const start = new Date(tps[0].time);
    const trackPoints = [];
    for (const tp of tps) {
      console.log("tp", tp);
      trackPoints.push(new TrackPoint({
        time: new Date(tp.time),
        altitudeMeters: 0,
        distanceMeters: 0,
        heartRateBpm: new HeartRateBpm(0),
        cadence: tp.cadence,
        sensorState: 'Present',
        extensions: new TrackPointExtensions({
          Speed: 0,
          Watts: tp.power,
        }),
      })
      );
    }
    const myLap: ActivityLap = new ActivityLap(
        start, {
        Calories: 0,
        DistanceMeters: 40000,
        Intensity: 'Active',
        TotalTimeSeconds: 4000,
        TriggerMethod: 'Distance',
        MaximumSpeed: 12,
        MaximumHeartRateBpm: new HeartRateInBeatsPerMinute({value: 180}),
        AverageHeartRateBpm: new HeartRateInBeatsPerMinute({value: 160}),
        Cadence: 80,
        Track: new Track({trackPoints}),
      });


    const tcxActivity = new Activity('Biking', {
      Id: start,
      Laps: [myLap],
      Notes: 'Activity Description',
    });
    const activityList = new ActivityList({activity: [tcxActivity]});
    const tcxObj = new TrainingCenterDatabase({activities: activityList});
    const xml: string = tcxObj.toXml();
    return(xml);
  }

}
