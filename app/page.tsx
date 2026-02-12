import SiteHeader from "../components/site-header";
import SectionObserver from "../components/section-observer";
import ScrollExpandMedia from "../components/ui/scroll-expansion-hero";
import GalleryLightbox from "../components/gallery-lightbox";
import AboutMobileCarousel from "../components/about-mobile-carousel";
import ToursMobileCarousel from "../components/tours-mobile-carousel";

export default function Home() {
  return (
    <main>
      <SectionObserver />
      <SiteHeader />

      <section className="scroll-hero snap-section" id="top">
        <ScrollExpandMedia
          mediaType="video"
          mediaSrc="/videos/Mount%20Tapulao%204K%20Drone%20Footage%20-%20DJI%20Mini%202.mp4"
          posterSrc="/images/background.jpg"
          bgImageSrc="/images/background.jpg"
          title="Mount Tapulao"
          date="High Peak of Zambales"
          scrollToExpand="Scroll once to start the reveal"
          overlayClassName="hero-overlay--middle"
          overlay={
            <div className="hero-mission">
              <div className="hero-mission-text">
                <p className="eyebrow">Eco tourism mission</p>
                <h1>
                  Protect Tapulao's pine and moss corridors by traveling lightly
                  and leaving only footprints.
                </h1>
                <p className="lead">
                  We craft low-impact routes, local guidance, and stewardship
                  tips so every visit supports the mountain and its communities.
                </p>
              </div>
              <div className="hero-mission-actions">
                <a className="btn primary" href="#planning">
                  Travel Responsibly
                </a>
                <a className="btn ghost" href="#stories">
                  Explore Sustainably
                </a>
              </div>
            </div>
          }
        />
      </section>

      <section className="section section-about snap-section" id="about">
        <div className="container section-frame">
          <div className="section-layout about-desktop-layout">
            <div className="section-copy">
              <div className="section-head reveal" style={{ animationDelay: "0.1s" }}>
                <p className="eyebrow">Meet your guide</p>
                <h2>
                  Local expertise that turns a long Tapulao climb into a
                  confident, well-paced journey.
                </h2>
                <p>
                  From jump-off to summit and safe descent, each segment is
                  planned around terrain, weather windows, and group energy so
                  you can focus on the experience.
                </p>
              </div>
              <div className="tag-row">
                <span className="tag">Trail intelligence</span>
                <span className="tag">Safety-first pacing</span>
                <span className="tag">Low-impact guiding</span>
              </div>
              <article className="card about-story-card reveal" style={{ animationDelay: "0.16s" }}>
                <h3>Guide story</h3>
                <p>
                  Based in Palauig and active on Mount Tapulao through changing
                  seasons, the guide supports beginners, returning hikers, and
                  overnight teams with calm, practical leadership.
                </p>
                <ul className="quick-list">
                  <li>
                    <strong>Home base</strong>
                    <span>Palauig, Zambales</span>
                  </li>
                  <li>
                    <strong>Primary terrain</strong>
                    <span>Tapulao ridge and summit corridor</span>
                  </li>
                  <li>
                    <strong>Best for</strong>
                    <span>First-time hikers and small groups</span>
                  </li>
                  <li>
                    <strong>Guiding style</strong>
                    <span>Brief, clear, and steady pacing</span>
                  </li>
                </ul>
              </article>
              <div className="info-strip about-briefing reveal" style={{ animationDelay: "0.2s" }}>
                Expect a structured briefing before takeoff: route plan,
                weather check, turnaround limits, and leave-no-trace reminders.
              </div>
            </div>
            <div className="section-panels">
              <div className="feature-grid about-feature-grid">
                <article className="card about-feature-card reveal" style={{ animationDelay: "0.15s" }}>
                  <div className="card-icon" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 3L4 15H9L6 21H18L15 15H20L12 3Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3>Reads trail conditions early</h3>
                  <p>
                    Adjusts pacing when heat, mud, or wind shifts so the group
                    avoids late-risk decisions.
                  </p>
                </article>
                <article className="card about-feature-card reveal" style={{ animationDelay: "0.22s" }}>
                  <div className="card-icon" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 17C6 12 10 9 14 9C18 9 20 12 20 17"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <path
                        d="M12 5V19"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <h3>Keeps the climb organized</h3>
                  <p>
                    Uses simple checkpoints for hydration, breaks, and
                    headcounts to keep everyone aligned.
                  </p>
                </article>
                <article className="card about-feature-card reveal" style={{ animationDelay: "0.3s" }}>
                  <div className="card-icon" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <circle
                        cx="12"
                        cy="12"
                        r="8"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M6 12H18"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <h3>Builds safety into every phase</h3>
                  <p>
                    Applies go/no-go calls for summit pushes, weather turns,
                    and descent timing.
                  </p>
                </article>
                <article className="card about-feature-card reveal" style={{ animationDelay: "0.34s" }}>
                  <div className="card-icon" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 8H20M6 12H18M8 16H16"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <h3>Works with local communities</h3>
                  <p>
                    Coordinates permits and on-ground updates with local
                    contacts around Palauig.
                  </p>
                </article>
              </div>
              <article className="card about-support-card reveal" style={{ animationDelay: "0.38s" }}>
                <h3>What you get on trek day</h3>
                <ul className="quick-list">
                  <li>
                    <strong>Pre-climb</strong>
                    <span>Permits, gear scan, route pacing plan</span>
                  </li>
                  <li>
                    <strong>Ascent</strong>
                    <span>Progress checks, hydration timing, terrain coaching</span>
                  </li>
                  <li>
                    <strong>Summit window</strong>
                    <span>Weather-based summit timing and turnaround call</span>
                  </li>
                  <li>
                    <strong>Descent</strong>
                    <span>Group pacing and safe exit to sign-out</span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
          <AboutMobileCarousel />
        </div>
      </section>

      <section className="section section-tours snap-section" id="tours">
        <div className="container section-frame">
          <div className="section-layout tours-layout tours-desktop-layout">
            <div className="section-copy tours-copy">
              <div className="section-head reveal" style={{ animationDelay: "0.1s" }}>
                <p className="eyebrow">Tours and packages</p>
                <h2>Choose a Tapulao climb package that fits your pace and goals.</h2>
                <p>
                  Flexible day-hike and overnight formats led by local guides,
                  with safety pacing and low-impact trail practices built into
                  every itinerary.
                </p>
              </div>
              <div className="info-strip reveal" style={{ animationDelay: "0.16s" }}>
                Environmental fee is 50 PHP per hiker. Final timing,
                checkpoints, and turnaround plans are confirmed during
                pre-climb briefing.
              </div>
              <div className="tour-stats reveal" style={{ animationDelay: "0.22s" }}>
                <article className="stat-card tour-stat">
                  <strong>Environmental fee</strong>
                  <p>50 PHP per hiker</p>
                </article>
                <article className="stat-card tour-stat">
                  <strong>Dayhike guide fee</strong>
                  <p>1,000 PHP + 100 PHP/hour after 6:00 PM</p>
                </article>
                <article className="stat-card tour-stat">
                  <strong>Overnight guide fee</strong>
                  <p>1,500 PHP</p>
                </article>
              </div>
            </div>
            <div className="section-panels tours-panels">
              <div className="tour-package-grid">
                <article className="card tour-package-card reveal" style={{ animationDelay: "0.14s" }}>
                  <p className="tour-package-type">Day hike package</p>
                  <h3>Tapulao express ascent</h3>
                  <p>
                    A focused single-day climb for strong pacing groups that
                    want a guided summit target and controlled turnaround plan.
                  </p>
                  <ul className="tour-meta">
                    <li>
                      <strong>Guide fee</strong>
                      <span>1,000 PHP</span>
                    </li>
                    <li>
                      <strong>Overtime</strong>
                      <span>100 PHP per hour after 6:00 PM</span>
                    </li>
                    <li>
                      <strong>Includes</strong>
                      <span>Briefing, pace checks, descent support</span>
                    </li>
                  </ul>
                </article>
                <article className="card tour-package-card reveal" style={{ animationDelay: "0.2s" }}>
                  <p className="tour-package-type">Overnight package</p>
                  <h3>Summit camp experience</h3>
                  <p>
                    Split the climb into two days with campsite recovery and a
                    calmer pre-dawn summit push based on weather windows.
                  </p>
                  <ul className="tour-meta">
                    <li>
                      <strong>Guide fee</strong>
                      <span>1,500 PHP</span>
                    </li>
                    <li>
                      <strong>Duration</strong>
                      <span>2 days / 1 night</span>
                    </li>
                    <li>
                      <strong>Includes</strong>
                      <span>Camp pacing, summit timing, safe exit plan</span>
                    </li>
                  </ul>
                </article>
              </div>
              <div className="tour-cta reveal" style={{ animationDelay: "0.26s" }}>
                <a className="btn primary" href="#planning">
                  Prepare your checklist
                </a>
                <a className="btn secondary" href="#gallery">
                  Preview trail visuals
                </a>
              </div>
            </div>
          </div>
          <ToursMobileCarousel />
        </div>
      </section>

      <section className="section section-gallery snap-section" id="gallery">
        <div className="container section-frame">
          <div className="section-layout gallery-layout">
            <div className="section-copy gallery-copy">
              <div className="section-head gallery-head reveal" style={{ animationDelay: "0.1s" }}>
                <p className="eyebrow">Gallery</p>
                <h2>A visual field guide to Tapulao's changing terrain.</h2>
                <p>
                  Browse ridge textures, pine corridors, and summit weather
                  moods to preview what your climb can feel like.
                </p>
              </div>
              <div className="tag-row gallery-tags reveal" style={{ animationDelay: "0.14s" }}>
                <span className="tag">Ridge light</span>
                <span className="tag">Pine corridor</span>
                <span className="tag">Summit mist</span>
              </div>
              <div className="info-strip gallery-note reveal" style={{ animationDelay: "0.18s" }}>
                Tap any image to open full view. Use side arrows on touch devices
                to move frame by frame.
              </div>
            </div>
            <div className="section-panels gallery-panels">
              <article className="card gallery-shell reveal" style={{ animationDelay: "0.16s" }}>
                <GalleryLightbox />
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-routes snap-section" id="routes">
        <div className="container section-frame">
          <div className="section-layout">
            <div className="section-copy">
              <div className="section-head reveal" style={{ animationDelay: "0.1s" }}>
                <p className="eyebrow">Routes</p>
                <h2>Choose your climb style.</h2>
                <p>
                  Route options depend on local conditions and guide
                  recommendations. Use this as a starting point and verify details
                  with tourism offices or accredited guides.
                </p>
              </div>
              <div className="info-strip">
                Trail length, timing, and campsite rules can change. Always
                confirm with local authorities.
              </div>
            </div>
            <div className="section-panels">
              <div className="split">
                <div className="card route-card reveal" style={{ animationDelay: "0.15s" }}>
                  <h3>Common route patterns</h3>
                  <ul className="route-list">
                    <li className="route-item">
                      <strong>Classic ridge approach</strong>
                      Long, steady ascent with sweeping coastal views as the trail
                      climbs into pine cover.
                    </li>
                    <li className="route-item">
                      <strong>Overnight summit push</strong>
                      Camp partway to reach the peak at sunrise and descend with
                      daylight.
                    </li>
                    <li className="route-item">
                      <strong>Exploration loops</strong>
                      Short side trips for viewpoints, with navigation guided by
                      local experts.
                    </li>
                  </ul>
                </div>
                <div className="card itinerary reveal" style={{ animationDelay: "0.22s" }}>
                  <h3>Sample 2-day flow</h3>
                  <ol>
                    <li>Meet your guide, register permits, and gear check.</li>
                    <li>Steady ridge ascent to a protected campsite.</li>
                    <li>Pre-dawn climb to the summit for sunrise views.</li>
                    <li>Descend after brunch, passing back through the pines.</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-planning snap-section" id="planning">
        <div className="container section-frame">
          <div className="section-layout">
            <div className="section-copy">
              <div className="section-head reveal" style={{ animationDelay: "0.1s" }}>
                <p className="eyebrow">Planning</p>
                <h2>Pack smart, climb responsibly.</h2>
                <p>
                  Tapulao can feel remote. Prepare for cool weather at the top and
                  bring everything back down.
                </p>
              </div>
            </div>
            <div className="section-panels planning-grid">
              <div className="card reveal" style={{ animationDelay: "0.16s" }}>
                <h3>Essentials checklist</h3>
                <ul className="checklist">
                  <li>
                    <span className="check">1</span>
                    Headlamp, extra batteries, and a printed route plan.
                  </li>
                  <li>
                    <span className="check">2</span>
                    Layered clothing for wind and early mornings.
                  </li>
                  <li>
                    <span className="check">3</span>
                    Water capacity for long ridge stretches.
                  </li>
                  <li>
                    <span className="check">4</span>
                    Rain shell, trail snacks, and a small first aid kit.
                  </li>
                </ul>
              </div>
              <div className="card reveal" style={{ animationDelay: "0.24s" }}>
                <h3>Leave no trace</h3>
                <ul className="checklist">
                  <li>
                    <span className="check">A</span>
                    Stay on established paths to protect mossy areas.
                  </li>
                  <li>
                    <span className="check">B</span>
                    Pack out all waste and avoid single-use plastics.
                  </li>
                  <li>
                    <span className="check">C</span>
                    Respect quiet hours at campsites and keep fires controlled.
                  </li>
                  <li>
                    <span className="check">D</span>
                    Support local guides and community services.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-stories snap-section" id="stories">
        <div className="container section-frame">
          <div className="section-layout">
            <div className="section-copy">
              <div className="section-head reveal" style={{ animationDelay: "0.1s" }}>
                <p className="eyebrow">Stories</p>
                <h2>What climbers remember most.</h2>
                <p>
                  The mountain feels different each climb. Here are the moments
                  travelers often share after a Tapulao trek.
                </p>
              </div>
            </div>
            <div className="section-panels">
              <div className="quote-grid">
                <article className="card reveal" style={{ animationDelay: "0.15s" }}>
                  <p className="quote">
                    "Pines stretching for hours, then sudden silence when the mist
                    rolls over the ridge."
                    <span>First-time trekker</span>
                  </p>
                </article>
                <article className="card reveal" style={{ animationDelay: "0.22s" }}>
                  <p className="quote">
                    "The sunrise felt like a reward you earn step by step, not a
                    postcard."
                    <span>Weekend hiker</span>
                  </p>
                </article>
                <article className="card reveal" style={{ animationDelay: "0.3s" }}>
                  <p className="quote">
                    "Camping under the pines is the kind of quiet you carry home."
                    <span>Local guide</span>
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta section-cta snap-section">
        <div className="container section-frame">
          <div className="cta-card reveal" style={{ animationDelay: "0.1s" }}>
            <div>
              <p className="eyebrow">Start planning</p>
              <h3>Build a Tapulao itinerary that fits your pace.</h3>
              <p className="lead">
                Use this guide as a base, then coordinate with local tour
                operators for the latest trail updates.
              </p>
            </div>
            <div>
              <a className="btn primary" href="#top">
                Back to top
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>
            Mount Tapulao guide draft. Always verify conditions, permits, and
            guide requirements before your climb.
          </p>
        </div>
      </footer>
    </main>
  );
}
