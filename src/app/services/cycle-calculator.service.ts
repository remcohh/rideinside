import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class CycleCalculatorService {
  tireResistance = {clinchers: 0.005, tubulars: 0.004, mtb: 0.012  };
  positionResistance = { hoods: 0.388, barTops: 0.445, barEnds:0.3, drops:0.233, aeroBar:0.2 };
  factor = 10;
  rweightv = 70; // rider weight
  bweightv = 9; // bike weight
  tires = 'clinchers';
  rollingRes = this.tireResistance[this.tires]; // rolling resistance
  theAero = 'hoods'; //position
  frontalArea = this.positionResistance[this.theAero];
  gradev = 0;
  headwindv = 0;
  temperaturev = 20;
  elevationv = 0;
  transv = 0.95; // no one knows what this is, so why bother presenting a choice?
  density = (1.293 - 0.00426 * this.temperaturev) * Math.exp(-this.elevationv / 7000.0);
  twt = 9.8 * (this.rweightv + this.bweightv);  // total weight in newtons
  a2 = 0.5 * this.frontalArea * this.density;  // full air resistance parameter
  tres = this.twt * (this.gradev + this.rollingRes); // gravity and rolling resistance

  newton = (aero, hw, tr, tran, p) => {        /* Newton's method */
    let vel = 20;       // Initial guess
    const max = 10;       // maximum iterations
    const tol = 0.05;     // tolerance
    for (let i=1; i < max; i++) {
      let tv = vel + hw;
      let aeroEff = (tv > 0.0) ? aero : -aero; // wind in face, must reverse effect
      let f = vel * (aeroEff * tv * tv + tr) - tran * p; // the function
      let fp = aeroEff * (3.0 * vel + hw) * tv + tr;     // the derivative
      let vNew = vel - f / fp;
      if (Math.abs(vNew - vel) < tol) return vNew;  // success
      vel = vNew;
    }
    return 0.0;  // failed to converge
  };

  speedFromPower = (power)=> (this.newton(this.a2, this.headwindv, this.tres, this.transv, power) * 3.6);
}






