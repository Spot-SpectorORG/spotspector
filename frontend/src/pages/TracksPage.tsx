import {useTrackStore} from '../enties/track/tracksStore'
import {useState} from 'react'


const GENRES = ['All', 'Rap', 'Trap', 'Pop', 'Key', 'Electronic', 'Indie'];

export function  TracksPage() {

  const tracks = useTrackStore((state) => state.tracks)
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  const filterTracks = tracks.filter((track) => {
   const filterActiveGenre =  activeGenre === 'All' ? true : track.genre === activeGenre;

    const query = searchQuery.toLowerCase().trim();
    const filterSearchQuery = track.title.toLowerCase().includes(query) || track.artists.some((a) => a.name.toLowerCase().includes(query));

    return filterActiveGenre && filterSearchQuery;
  });

  const visibleTracks = [...filterTracks].sort((a, b) => {
    if (sortBy === 'popular') return b.plays_count - a.plays_count;
    if (sortBy === 'newest') return b.album.release_date.localeCompare(a.album.release_date)
    return a.album.release_date.localeCompare(b.album.release_date)
  });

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
                  {visibleTracks.slice(0, 4).map((track) => (
                    <article key={track.public_id} className="trending-card">
                      <div className="trending-cover-wrap">
                        {track.cover ? (
                          <img
                            src={track.cover}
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
    </div>
  );
};
