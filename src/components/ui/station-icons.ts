import type { LayerId } from '@/data/layers';
import {
  DataBaseIcon,
  EarthIcon,
  ForumIcon,
  MachineLearningModelIcon,
  SearchLocateIcon,
  SettingsIcon,
} from './icons';

/** One icon per station, shared by the navigation and the pipeline map. */
export const STATION_ICON: Record<LayerId | 'source', typeof EarthIcon> = {
  source: EarthIcon,
  scraper: SearchLocateIcon,
  worker: SettingsIcon,
  database: DataBaseIcon,
  api: MachineLearningModelIcon,
  interface: ForumIcon,
};
