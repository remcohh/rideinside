import {Injectable} from '@angular/core';
import {Observable, timer} from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class RegistrationService {
  elapsed: Observable<number>;

  constructor() {
  }

  start(){
    this.elapsed = timer(0,1000);
  }
}
