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

  createTcx(laps) {
    const start = new Date(laps[0][0].time);
    let totalDistance = 0;

    const tcxLaps = [];
    let sumPreviousLaps = 0;

    laps.forEach((tps) => {
      const trackPoints = [];
      tps.forEach((tp, index) => {
        if (index > 0) {
          const deltaTime = (tp.time - tps[index - 1].time) / 1000;
          const deltaDistance = deltaTime * tp.speed / 3.6;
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
      const totalTime = (trackPoints[trackPoints.length - 1].Time - trackPoints[0].Time) / 1000;
      const totalLapDistance = trackPoints[trackPoints.length - 1].DistanceMeters - sumPreviousLaps;
      sumPreviousLaps += totalLapDistance;
      const myLap: ActivityLap = new ActivityLap(
        start, {
          Calories: 0,
          DistanceMeters: totalLapDistance,
          Intensity: 'Active',
          TotalTimeSeconds: totalTime,
          TriggerMethod: 'Distance',
          MaximumSpeed: 12,
          MaximumHeartRateBpm: new HeartRateInBeatsPerMinute({value: 180}),
          AverageHeartRateBpm: new HeartRateInBeatsPerMinute({value: 160}),
          Cadence: 80,
          Track: new Track({trackPoints}),
        });
      tcxLaps.push(myLap);
    });

    const tcxActivity = new Activity('Biking', {
      Id: start,
      Laps: tcxLaps,
      Notes: 'Activity Description',
    });
    const activityList = new ActivityList({activity: [tcxActivity]});
    const tcxObj = new TrainingCenterDatabase({activities: activityList});
    const xml: string = tcxObj.toXml();
    return (xml);
  }
}
