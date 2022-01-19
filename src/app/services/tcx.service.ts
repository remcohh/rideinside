import {Injectable} from '@angular/core';
import { TrainingCenterDatabase,
  Activity,
  ActivityLap,
  Track,
  TrackPoint,
  Position,
  HeartRateBpm,
  TrackPointExtensions,
  ActivityList,
  HeartRateInBeatsPerMinute, } from 'tcx-builder';

@Injectable({
  providedIn: 'root',
})
export class TcxService {

  constructor() {}

  createTcx(){

    const startDate = new Date(2022,0,18,9);

    const trackPoints: TrackPoint[] = [...Array(10)].map((_, i) => {
      const time = new Date(startDate.setSeconds(startDate.getSeconds()+i*3));
      return new TrackPoint({
        time,
        altitudeMeters: 100,
        distanceMeters: 0,
        heartRateBpm: new HeartRateBpm(150),
        cadence: 80,
        sensorState: 'Present',
        extensions: new TrackPointExtensions({
          Speed: 10,
          Watts: 200,
        }),
      })
    });


    // const trackPoints: TrackPoint[] = [
    //   new TrackPoint({
    //     time: new Date(),
    //     position: new Position(48.853444, 2.348780),
    //     altitudeMeters: 100,
    //     distanceMeters: 0,
    //     heartRateBpm: new HeartRateBpm(150),
    //     cadence: 80,
    //     sensorState: 'Present',
    //     extensions: new TrackPointExtensions({
    //       Speed: 10,
    //       Watts: 200,
    //     }),
    //   }),
    // ];

    const myLap: ActivityLap = new ActivityLap(
      startDate, {
      Calories: 0,
      DistanceMeters: 40000,
      Intensity: 'Active',
      TotalTimeSeconds: 4000,
      TriggerMethod: 'Distance',
      MaximumSpeed: 12,
      MaximumHeartRateBpm: new HeartRateInBeatsPerMinute({ value: 180 }),
      AverageHeartRateBpm: new HeartRateInBeatsPerMinute({ value: 160 }),
      Cadence: 80,
      Track: new Track({ trackPoints }),
    });

    const tcxActivity = new Activity('Biking', {
      Id: startDate,
      Laps: [ myLap ],
      Notes: 'Activity Description',
    });
    const activityList = new ActivityList({ activity: [tcxActivity] });

    const tcxObj = new TrainingCenterDatabase({ activities: activityList });

    const xml: string = tcxObj.toXml();
    console.log("tcx", xml );

  }

}
