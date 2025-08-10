import { Component } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { BossesItem } from '../../models/bossesitem.model';
import { GokuService } from '../../services/goku.service';
import { Router } from '@angular/router';
import { Bosses } from '../../models/bosses.model';
import { DetailpageComponent } from "../detailpage/detailpage.component";

@Component({
  selector: 'app-homepage',
  imports: [DetailpageComponent],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.scss',
})
export class HomepageComponent {
  myData$!: Observable<Bosses>;
  subscription: Subscription[] = [];
  myBosses: BossesItem[] = [];

  constructor(private bossesService: GokuService, private router: Router) {
    console.log('Constructor: Creating observable...');
    this.myData$ = this.bossesService.getBosses();
  }

  ngOnInit() {
    console.log('ngOnInit: Starting subscription...');
    this.subscription.push(
      this.myData$.subscribe({
        next: (data: Bosses) => {
          console.log('API Response:', data);
          if (data && data.data && data.data.length > 0) {
            this.myBosses = data.data;
            console.log('Bosses data loaded:', data.data.length, 'items');
          } else {
            this.myBosses = [];
            console.log('No bosses data or empty array');
          }
        },
        error: (error) => {
          console.error('Error loading bosses data:', error);
          this.myBosses = [];
        },
      })
    );
  }

  ngOnDestroy() {
    this.subscription.forEach((sub) => sub.unsubscribe());
  }

  navigateToDetail(bossId: string) {
    console.log('Navigating to detail page for boss ID:', bossId);
    this.router.navigate(['/detail', bossId]);
  }
}
