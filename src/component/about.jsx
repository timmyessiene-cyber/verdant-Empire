import { Link } from 'react-router-dom'
import styles from './about.module.css'
// import aboutpic from '../assets/ceo.jpg'

function AboutPage() {
  return (
    <>
      <section className={styles.section_1}>

        <div>

          <div className={styles.intro}>
            <h1>ABOUT</h1>
            <Link to="/contact" className="main_cta">Contact</Link>
          </div>

          <div className={styles.about}>
            {/* <div className={styles.about_img_div}>
              <img src={aboutpic} alt="main act" className="main_act" />
            </div> */}

            <div className={styles.about_img_div}>
            </div>

            <div className={styles.about_content}>
              <div>
                <p>Chief Executive Officer, Main Act</p>
                <h2>Shiynsah Laurence</h2>
              </div>

              <div className={styles.credentials}>

                <div className={styles.credentials_intro}>
                  <h2>Credentials</h2>
                  <p>with his team...</p>
                </div>

                <div className={styles.credential_cards}>
                  <div className="credential">
                    <h3>150+</h3>
                    <p>MEMORIES CAPTURED</p>
                  </div>

                  <div className="credential">
                    <h3>12+</h3>
                    <p>YEARS OF EXPERIENCE</p>
                  </div>
                </div>

                <button className="main_cta">Contact</button>
              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  )
}

export default AboutPage;