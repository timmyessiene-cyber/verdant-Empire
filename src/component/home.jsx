import { Link } from 'react-router-dom';
import './home.css';
// import heroImg from '../assets/hero_img.jpg'
import dnForget from '../assets/dn_forget.jpg'
import pregnantLady from '../assets/pregnant_lady.jpg'


function HomePage() {
  return (
    <>
      <section className="section_1">
        <div>
          <div className="intro">
            <h1>WE CAPTURE YOUR BEST <span>MEMORIES</span></h1>
            <Link to="/contact" className="main_cta">Contact</Link>
          </div>

          {/* <img className="hero_img" src={heroImg} alt="wedding picture" /> */}
          <div className="hero_img"></div>

        </div>
      </section>

      <section className="section_2">
        <div>

          <div className="intro">
            <h4>Life happens once, keep it close</h4>
            <img src={dnForget} alt="smiling girl in a black dress" />
          </div>

          <div className="event_types">
            <p>Refuse to forget that</p>

            <div className="event_list">
              <div>
                <p>Wedding</p>
              </div>

              <div>
                <p>Funeral</p>
              </div>

              <div>
                <p>Birthday</p>
              </div>

              <div>
                <p>Babyshower</p>
              </div>

              <div>
                <p>& more</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      <section className="section_3">

        <div>
          <div className="intro">
            <h2>Time travel</h2>
            <p>A visual legacy for you, your kids and grand kids. Create something that lives on forever</p>
          </div>

          <div className="credentials">
            <h2>Credentials</h2>

            <div>
              <div className="credential">
                <h3>150+</h3>
                <p>MEMORIES CAPTURED</p>
              </div>

              <div className="credential">
                <h3>12+</h3>
                <p>YEARS OF EXPERIENCE</p>
              </div>
            </div>

            <Link to="/contact" className="main_cta">Contact</Link>
          </div>
        </div>

      </section>

      <section className="section_4">

        <div>
          <div className="intro">
            <h2>Event photography <span>experts</span></h2>
            <Link to="/gallery" className="secondary_cta">Explore Gallery</Link>
          </div>

          <div className="images">
            <div className="large large_img1"></div>
            <div className="large large_img2"></div>
            <div className="large large_img3"></div>
          </div>

          {/* <div>
            <div>Left</div>
            <div>right</div>
          </div> */}
        </div>

      </section>

      <section className="section_5">

        <div>

          <div>
            <h2>Client Reviews</h2>
          </div>

          <div className="reviews">

            <div className="review">
              <p>"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."</p>
              <p>- John Doe</p>
            </div>

            <div className="review1">
              <p>"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."</p>
              <p>- Jane Smith</p>
            </div>

            <div className="review">
              <p>"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."</p>
              <p>- Bob Johnson</p>
            </div>

          </div>

          <div className="directions">
            <div>Left</div>
            <div>right</div>
          </div>

        </div>

      </section>

      <section className="section_6">

        <div>
          <div>
            <h2>You could come to us or we could come to you</h2>
          </div>

          <div className="shoot_categories">

            <div className="studio">
              <p>MEMORIES CAPTURED</p>
              <h3>Studio Shoot</h3>
            </div>

            <div className="in_person">
              <p>MEMORIES CAPTURED</p>
              <h3>In-person Shoot</h3>
            </div>

          </div>

          <div className="div_link">
            <Link to="/contact" className="main_cta">Contact</Link>
          </div>

        </div>

      </section>

      <section className="section_7">

        <div>
          <div>
            <h3>The time we lose, we can't get back</h3>
          </div>

          <div className="img_mems">

            <img src={pregnantLady} alt="pregnant lady" />

            <div>
              <h3><span>Memories</span> help us remember</h3>
              <p></p>
              <Link to="/contact" className="main_cta">Contact</Link>
            </div>

          </div>
        </div>

      </section>

      <section className="section_8">

        <div>
          <div className="intro">
            <h2>Something you don't want to forget. That emotion you feel but can't explain: It's NOSTALIGIA</h2>
          </div>

          <Link to="/contact" className="main_cta">Contact</Link>
        </div>

      </section>
    </>
  )
}


export default HomePage;