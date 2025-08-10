import { BossesItem } from './bossesitem.model';

export interface Bosses {
  success: boolean;
  count: number;
  total: number;
  data: BossesItem[];
}
