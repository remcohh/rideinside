import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  public appPages = [
    { title: 'Just ride', url: '/ride', icon: 'play' },
    { title: 'Ride and watch', url: '/watch', icon: 'tv' },
    { title: 'Interval training', url: '/interval', icon: 'timer' },
    { title: 'Scenic ride', url: '/scenic', icon: 'sunny' },
    { title: 'Games', url: '/games', icon: 'game-controller' },
    { title: 'Settings', url: '/settings', icon: 'settings' },
  ];
  constructor() {}
}
