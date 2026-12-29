import {useTrackStore} from '../enties/track/tracksStore'
import {useState,useEffect} from 'react'
import { formatDuration } from '../shared/utils/formatDuration';


const GENRES = ['All', 'Rap', 'Trap', 'Pop', 'Key', 'Electronic', 'Indie'];

export function  TracksPage() {

  const tracks = useTrackStore((state) => state.tracks)
  const trackApi = useTrackStore((state) => state.fetchTracks)

  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  const filterTracks = tracks.filter((track) => {
   const filterActiveGenre =  activeGenre === 'All' ? true : track.genre === activeGenre;

    const query = searchQuery.toLowerCase().trim();
    const filterSearchQuery = track.title.toLowerCase().includes(query) || track.artists.some((a) => a.name.toLowerCase().includes(query));

    return filterActiveGenre && filterSearchQuery;
  });

  // const visibleTracks = [...filterTracks].sort((a, b) => {
  //   if (sortBy === 'popular') return (b.plays_count ?? 0) - (a.plays_count ?? 0);

  //   const dateA = a.release_date || a.album?.release_date || '';
  //   const dateB = b.release_date || b.album?.release_date || '';

  //   if (sortBy === 'newest') return dateB.localeCompare(dateA);
  //   return dateA.localeCompare(dateB);
  // });




  useEffect(() => {
    const orderMap: Record<string, string> = {
          popular: '-plays_count',
          newest: '-release_date',
          oldest: 'release_date',
        };

        trackApi(orderMap[sortBy]);

  },[sortBy, trackApi])

  return (
    <div className="tracks-page">
      <header className="tracks-header">
        <h1 className="tracks-title">All Tracks</h1>
        <p className="tracks-subtitle">
          Fresh releases from independent artists in high bitrate.
        </p>

        <div className="tracks-controls">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="tracks-search"
            placeholder="Search by track or artist..."
          />

          <select className="tracks-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="popular">Sort: Popular</option>
            <option value="newest">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
          </select>
        </div>

        <div className="tracks-genres">
          {GENRES.map((genre) => {
            const isActive = activeGenre === genre;

            return (
              <button
                key={genre}
                type="button"
                onClick={() => setActiveGenre(genre)}
                className={`genre-chip ${isActive ? 'active' : ''}`}
              >
                {genre}
              </button>
            );
          })}
        </div>
      </header>

      <section className="trending-section">
        <div className="section-head">
          <h2 className="section-title">Trending Now</h2>
          <button type="button" className="see-more-btn">
            See more
          </button>
        </div>

        <div className="trending-grid">
          {filterTracks.slice(0, 4).map((track) => (
                    <article key={track.public_id} className="trending-card">
                      <div className="trending-cover-wrap">
                        {(track.album?.cover || track.cover)? (
                          <img
                            src={track.album?.cover || track.cover || ''}
                            alt={track.title}
                            className="trending-cover-img"
                          />
                        ) : (
                          <div className="trending-cover-placeholder">
                            <div className="trending-cover-ring" />
                          </div>
                        )}


                <button
                          type="button"
                          className="trending-play-btn"
                          aria-label={`Play ${track.title}`}>
                          ▶
                </button>
              </div>

              <h3 className="trending-card-title">{track.title}</h3>
              <p className="trending-card-meta">
                              {track.artists.map((a) => a.name).join(', ')}
                              {track.genre ? ` · ${track.genre}` : ''}
                            </p>

            </article>
          ))}
        </div>
      </section>


        <section className="all-tracks-section">
          <h2 className="section-title">All Tracks</h2>

          <div className="tracks-table">
            <div className="tracks-table-head">
              <div className="track-col-index">#</div>
              <div className="track-col-title">TITLE</div>
              <div className="track-col-album">ALBUM</div>
              <div className="track-col-genre">GENRE</div>
              <div className="track-col-plays">PLAYS</div>
              <div className="track-col-time">TIME</div>
              <div className="track-col-action" />
            </div>

            <div className="tracks-table-body">
              {filterTracks.map((track, index) => (
                <div key={track.public_id} className="track-row">
                  <div className="track-col-index">
                    <span className="track-num">{index + 1}</span>
                    <button type="button" className="track-row-play">
                      ▶
                    </button>
                  </div>

                  <div className="track-col-title">
                    {(track.album?.cover || track.cover) ? (
                      <img src={track.album?.cover || track.cover || ''} alt={track.title} className="track-row-cover" />
                    ) : (
                      <div className="track-row-placeholder" />
                    )}

                    <div className="track-row-info">
                      <div className="track-row-name">{track.title}</div>
                      <div className="track-row-artist">
                        {track.artists.map((a) => a.name).join(', ')}
                      </div>
                    </div>
                  </div>

                  <div className="track-col-album">{track.album.title}</div>

                  <div className="track-col-genre">
                    {track.genre && <span className="track-genre-badge">{track.genre}</span>}
                  </div>

                  <div className="track-col-plays">{track.plays_count}</div>
                  {/*<div className="track-col-time">{track.duration_ms || '--:--'}</div>*/}
                  <span>{formatDuration(track.duration_ms)}</span>




                  <div className="track-col-action">
                    <button type="button" className="track-action-btn">
                      ♥
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>




      <div className="player-bar">
        <div className="player-bar-inner">
          <div className="player-left">
            <div className="player-cover-placeholder" />
            <div className="player-track-info">
              <div className="player-track-title">Paper Satellites</div>
              <div className="player-track-artist">Lune Atlas</div>
            </div>
            <button type="button" className="player-like-btn">
              ♥
            </button>
          </div>

          <div className="player-center">
            <div className="player-controls">
              <button type="button" className="player-step-btn">
                ⏮
              </button>
              <button type="button" className="player-main-btn">
                ❚❚
              </button>
              <button type="button" className="player-step-btn">
                ⏭
              </button>
            </div>

            <div className="player-progress-wrap">
              <span className="player-time">1:15</span>
              <div className="player-progress-bar">
                <div className="player-progress-fill" />
                <div className="player-progress-thumb" />
              </div>
              <span className="player-time">3:24</span>
            </div>
          </div>

          <div className="player-right">
            <button type="button" className="player-vol-btn">
              ♪
            </button>
            <div className="player-vol-bar">
              <div className="player-vol-fill" />
              <div className="player-vol-thumb" />
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};
