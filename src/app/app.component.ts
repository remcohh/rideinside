import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  public appPages = [
    { title: 'Cockpit', url: '/cockpit/default', icon: 'warning' },
    { title: 'Devices', url: '/folder/Inbox', icon: 'warning' },
  ];
  constructor() {}
}
