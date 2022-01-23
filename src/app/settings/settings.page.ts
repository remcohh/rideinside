import { Component, OnInit, Renderer2 } from '@angular/core';
import {StorageService} from '../services/storage.service';

import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-folder',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
})
export class SettingsPage implements OnInit {
  dark = false;
  constructor(
    private renderer: Renderer2,
    private storage: StorageService
  ) { }

  ngOnInit() {
    this.dark = document.body.classList[0] === 'dark';
  }

  toggleDarkModeHandler = () => {
    this.dark = !this.dark;
    this.storage.set('dark_mode', this.dark);
    if(this.dark){
      this.renderer.addClass(document.body, 'dark');
    }else{
      this.renderer.removeClass(document.body, 'dark');
    }
  };
}
