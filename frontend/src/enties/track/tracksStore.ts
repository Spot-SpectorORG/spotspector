import { create } from 'zustand'


 export const TRACKS_MOCK: Track[] = [
  {
    public_id: 'track-1',
        title: 'Midnight Static',
        artists: [{ public_id: 'art-1', name: 'Neon Harbor' }],
        album: { public_id: 'alb-1', title: 'Midnight EP', release_date: '2026-12-01' },
        plays_count: 1420,
        duration_ms: 192000,
        genre: 'Rap',
        cover: '',
  },
  {
    public_id: 'track-2',
        title: 'Midnight',
        artists: [{ public_id: 'art-2', name: 'Neon Har' }],
        album: { public_id: 'alb-2', title: 'EP', release_date: '2026-12-01' },
        plays_count: 1420,
        duration_ms: 192009,
        genre: 'Trap',
        cover: '',
  },
  {
    public_id: 'track-3',
        title: 'Static',
        artists: [{ public_id: 'art-3', name: 'Harbor' }],
        album: { public_id: 'alb-3', title: 'Midnigh', release_date: '2026-12-01' },
        plays_count: 1420,
        duration_ms: 19200,
        genre: 'Trap',
        cover: '',
  },
  {
    public_id: 'track-4',
        title: 'M-Static',
        artists: [{ public_id: 'art-4', name: 'Neon bor' }],
        album: { public_id: 'alb-4', title: 'Midnight P', release_date: '2026-12-01' },
        plays_count: 1420,
        duration_ms: 12000,
        genre: 'Key',
        cover: '',
  },
];


export type Track = {
  public_id: string,
  title: string,
  artists: { public_id: string; name: string }[],
  album: { public_id: string, title: string, release_date: string },
  plays_count: number,
  duration_ms: number | null,
  genre?: string;
  cover?: string;
}

type TracksState = {
  tracks: Track[];
};

export const useTrackStore = create<TracksState>(() => ({
  tracks: TRACKS_MOCK,
}))
