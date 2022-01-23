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
import {subscribeToIterable} from "rxjs/internal-compatibility";

@Injectable({
  providedIn: 'root',
})
export class TcxService {

  constructor() {}

  createTcx(tps) {
    const start = new Date(tps[0].time);
    const trackPoints = [];
    let totalDistance = 0;
    tps.forEach((tp, index) => {
      if(index > 0){
        const deltaTime = (tp.time - tps[index -1].time)/1000;
        const deltaDistance = deltaTime * tp.speed/3.6;
        totalDistance = totalDistance + deltaDistance;
      }
      trackPoints.push(new TrackPoint({
          time: new Date(tp.time),
          altitudeMeters: 0,
          distanceMeters: totalDistance, //tp.distance,
          heartRateBpm: new HeartRateBpm(tp.heartRate),
          cadence: tp.cadence,
          sensorState: 'Present',
          extensions: new TrackPointExtensions({
            Watts: tp.power,
          }),
        })
      );
    });
    const totalTime = (tps[tps.length -1].time - tps[0].time)/1000;
    const myLap: ActivityLap = new ActivityLap(
        start, {
        Calories: 0,
        DistanceMeters: totalDistance,
        Intensity: 'Active',
        TotalTimeSeconds: totalTime,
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
