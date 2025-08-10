import { Component, OnDestroy, OnInit } from '@angular/core';
import { GokuService } from '../../services/goku.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { BossesItem } from '../../models/bossesitem.model';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-detailpage',
  imports: [AsyncPipe],
  templateUrl: './detailpage.component.html',
  styleUrl: './detailpage.component.scss',
})
export class DetailpageComponent implements OnInit, OnDestroy {
  myBossesItem$!: Observable<BossesItem>;
  subscriptions: Subscription[] = [];
  bossId: string = '';

  constructor(
    private itemBossesService: GokuService,
    private activeRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // Get boss ID from route parameters
    this.bossId = this.activeRoute.snapshot.params['id'];
    console.log('Boss ID from route:', this.bossId);
    
    // Create observable for the specific boss
    this.myBossesItem$ = this.itemBossesService.getBossById(this.bossId);
    
    // Subscribe to debug the API response
    this.subscriptions.push(
      this.myBossesItem$.subscribe({
        next: (data: BossesItem) => {
          console.log('Single Boss API Response:', data);
        },
        error: (error) => {
          console.error('Error loading boss detail:', error);
        }
      })
    );
  }

  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

}
