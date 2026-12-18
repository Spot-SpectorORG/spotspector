import { Link } from 'react-router-dom'
import { useUIStore } from '../shared/store/uiStore'

export function Footer() {

  const {registerOpen} = useUIStore()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-cta">
          <div className="footer-cta-text">
            <h3>Ready for the underground?</h3>
            <p>Sign up and stream independent artists in high bitrate with zero limits.</p>
          </div>

          <div className="footer-cta-rings" aria-hidden="true">
            <span className="footer-ring"></span>
            <span className="footer-ring"></span>
          </div>

          <button className="footer-cta-btn" onClick={registerOpen}>Create Free Account →</button>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-badge">S</div>
              <span>SpotSpector</span>
            </div>
            <p className="footer-desc">
              Independent music streaming in high bitrate. No ads, no subscriptions.
            </p>
            <div className="footer-socials">
              <a href="https://github.com/Spot-SpectorORG/spotspector" target="_blank" rel="noreferrer" className="footer-social">GH</a>
              <a href="#discord" className="footer-social">DC</a>
              <a href="#telegram" className="footer-social">TG</a>
              <a href="#instagram" className="footer-social">IG</a>
            </div>
          </div>

          <div className="footer-nav">
            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                 <Link to="/">Home</Link>
                 <Link to="/tracks">Tracks</Link>
                 <Link to="/albums">Albums</Link>
                 <Link to="/genres">Genres</Link>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Community</h4>
              <ul>
                <li><button className="footer-link-btn">Join as Artist</button></li>
                <li><a href="https://github.com" target="_blank" rel="noreferrer">Contributors</a></li>
                <li><a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a></li>
                <li><a href="#discord">Discord</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 SpotSpector. All rights reserved.</p>
          <div className="footer-badges">
            <span className="footer-badge">React</span>
            <span className="footer-badge">Django</span>
            <span className="footer-badge">Indie</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
