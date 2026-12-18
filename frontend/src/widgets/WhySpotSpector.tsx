import { Link } from 'react-router-dom'
import {useUIStore} from '../shared/store/uiStore'

export function WhySpector() {
const {registerOpen} = useUIStore()

  return (

      <section className="why-block">
         <h2 className="why-title">Why SpotSpector</h2>
      <div className="why-grid">

       <div className="why-card">
          <img src="" alt="why" className="why-icon" />
           <h3 className="card-title">Some</h3>
           <p className="why-desc"></p>
        </div>

        <div className="why-card">
          <img src="" alt="why" className="why-icon" />
           <h3 className="card-title">Some</h3>
           <p className="why-desc">blabla</p>
        </div>

        <div className="why-card">
          <img src="" alt="why" className="why-icon" />
           <h3 className="card-title">Some</h3>
           <p className="why-desc">blabla</p>
           </div>
      </div>

      <div className="why-wide-grid">
        <div className="why-wide-card">
          <span className="why-tag">Built for Creators</span>
          <h3 className="why-card-title">Drop Your Sound</h3>
          <p className="why-desc">Independent space without complex labels or fees. Upload releases, build your fanbase, and get featured.</p>
          <button className="why-outline-btn" onClick={registerOpen}>Join as Artist →</button>
        </div>

        <div className="why-wide-card">
          <span className="why-tag">No Paywalls</span>
          <h3 className="why-card-title">Everything Unlocked</h3>
          <ul className="why-list">
            <li className="why-list-item">
              <span className="why-check">✓</span>
              <span>Unlimited track skips</span>
            </li>
            <li className="why-list-item">
              <span className="why-check">✓</span>
              <span>Full albums without subscription</span>
            </li>
            <li className="why-list-item">
              <span className="why-check">✓</span>
              <span>High-bitrate streaming by default</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="why-pills">
        <span className="why-pill">No Algorithms</span>
        <span className="why-pill">Instant Playback</span>
        <span className="why-pill">Indie Scene</span>
        <span className="why-pill">Open Community</span>
        <span className="why-pill">Dark UI Native</span>
      </div>

      <div className="why-stats">
        <div className="why-stats-list">
          <div className="why-stat">
            <strong className="why-stat-num">320 kbps</strong>
            <span className="why-stat-label">Quality</span>
          </div>
          <div className="why-stat">
            <strong className="why-stat-num">0%</strong>
            <span className="why-stat-label">Ads</span>
          </div>
          <div className="why-stat">
            <strong className="why-stat-num">24/7</strong>
            <span className="why-stat-label">Free Access</span>
          </div>
        </div>

        <Link to="/tracks" className="why-primary-btn" >Explore All Tracks →</Link>.
      </div>


      </section>
   )
}
