import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { Bosses } from './models/bosses.model';
import { BossesItem } from './models/bossesitem.model';
import { GokuService } from './services/goku.service';
import { DetailpageComponent } from "./components/detailpage/detailpage.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DetailpageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'demoAPI';

}
