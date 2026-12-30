import { create } from 'zustand'
import {BASE_URL} from '../../shared/api/client'

//  export const TRACKS_MOCK: Track[] = [
//   {
//     public_id: 'track-1',
//         title: 'Midnight Static',
//         artists: [{ public_id: 'art-1', name: 'Neon Harbor' }],
//         album: { public_id: 'alb-1', title: 'Midnight EP', release_date: '2026-12-01' },
//         plays_count: 1420,
//         duration_ms: 192000,
//         genre: 'Rap',
//         cover: '',
//   },
//   {
//     public_id: 'track-2',
//         title: 'Midnight',
//         artists: [{ public_id: 'art-2', name: 'Neon Har' }],
//         album: { public_id: 'alb-2', title: 'EP', release_date: '2026-12-01' },
//         plays_count: 1420,
//         duration_ms: 192009,
//         genre: 'Trap',
//         cover: '',
//   },
//   {
//     public_id: 'track-3',
//         title: 'Static',
//         artists: [{ public_id: 'art-3', name: 'Harbor' }],
//         album: { public_id: 'alb-3', title: 'Midnigh', release_date: '2026-12-01' },
//         plays_count: 1420,
//         duration_ms: 19200,
//         genre: 'Trap',
//         cover: '',
//   },
//   {
//     public_id: 'track-4',
//         title: 'M-Static',
//         artists: [{ public_id: 'art-4', name: 'Neon bor' }],
//         album: { public_id: 'alb-4', title: 'Midnight P', release_date: '2026-12-01' },
//         plays_count: 1420,
//         duration_ms: 12000,
//         genre: 'Key',
//         cover: '',
//   },
// ];


export type Track = {
  public_id: string,
  title: string,
  artists: { public_id: string; name: string; avatar?: string | null; }[],
  album: { public_id: string, title: string, release_date?: string | null, cover?: string | null } | null,
  plays_count: number,
  duration_ms: number | null,
  genre?: string;
  cover?: string | null;
  release_date?: string | null;
}

type TracksState = {
  tracks: Track[];
  isLoading: boolean;
  error: string | null;
  fetchTracks: (ordering?: string) => Promise<void>;
};

export const useTrackStore = create<TracksState>((set) => ({
  tracks: [],
  isLoading: false,
  error: null,
  fetchTracks: async (ordering) => {
    set({ isLoading: true, error: null });

    try {
      const url = ordering
            ? `${BASE_URL}/music/tracks/?ordering=${ordering}`
            : `${BASE_URL}/music/tracks/`;
      const res = await fetch(url);

      if (!res.ok) throw new Error('Not Found. 404');
      const data = await res.json();
      set({tracks: data, isLoading: false})
    } catch (err) {
      console.log(`${err}: Try again.`);
      set({ error: err, isLoading: false })
    }
  }
}))
