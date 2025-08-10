import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Bosses } from '../models/bosses.model';
import { BossesItem } from '../models/bossesitem.model';

@Injectable({
  providedIn: 'root',
})
export class GokuService {
  myURL = 'https://eldenring.fanapis.com/api/bosses';

  constructor(private http: HttpClient) {}

  getBosses() {
    return this.http.get<Bosses>(this.myURL);
  }

  getBossById(id: string): Observable<BossesItem> {
    return this.http.get<{data: BossesItem}>(`${this.myURL}/${id}`).pipe(
      map(response => response.data)
    );
  }
}
