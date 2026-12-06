import { useEffect, useState } from 'react';
import { useArtistStore } from './artistsStore';
import { Heart } from 'lucide-react';


export function Artists() {
  const { artists, isLoading, error, fetchArtists } = useArtistStore();
  const [followId, setFollowId] = useState<string[]>([]);


  useEffect(() => {
    fetchArtists()
  }, [fetchArtists])


  if (isLoading) {
    return <div>Loading...</div>
  }
  if (error) {
    return <div>Error</div>
  }

  const listArtists = artists.slice(0, 8).map(artist => <li key={artist.public_id} className="artist-card">
    <a href={`#artist-${artist.public_id}`} className="artist-link" onClick={(e) => { e.preventDefault(); console.log('You clicked the artist:', artist.name, artist.public_id) }}>
      {artist.avatar ? (
        <img src={artist.avatar} alt={artist.name} className="artist-avatar" />
      ) : (
        <div className="artist-avatar-placeholder">{artist.name[0]}</div>
      )}

      <p className="artist-name">{artist.name}</p>
      <div className="artist-intro">
        <p>Genres: {artist.genres?.map((g) => g.name).join(', ') || '-'} </p>
      </div>

      <div className="artist-btn">
        <button className="see-track-btn">See more</button>

        <button className={followId.includes(artist.public_id) ? 'follow-btn active' : 'follow-btn'} onClick={() => setFollowId(followId.includes(artist.public_id) ? followId.filter((id) => id !== artist.public_id) : [...followId, artist.public_id])}>{followId.includes(artist.public_id )? <Heart size={16} fill="#f43f5e" color="f43f5e" /> : 'Follow →' }</button>
      </div>
    </a>
  </li>)

  return (
    <>
      <section className="artists-section">
        <h2 className="artists-title">Popular Artists</h2>
      <ul className="artists-list">{listArtists}</ul>
      </section>
    </>
  )
}
