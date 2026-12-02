import styles from './service.module.css'
import { Link } from 'react-router-dom'

function ServicesPage() {
  return (
    <>
      <section className={styles.section_1}>
        <div>

          <div className={styles.intro}>
            <h1>SERVICES</h1>
            <Link to="/contact" className="main_cta">Contact</Link>
          </div>

        </div>
      </section>

      <section className={styles.section_2}>
        <div>

          <div className={styles.service_list}>

            <div>
              <div className={styles.service_intro}>
                <h2>Indoor/Studio shoot</h2>
              </div>

              <div className={styles.service_pricing}>
                <h3>Pricing</h3>
                <p>Ranging from 10,000 XAF to 15,000 XAF depending on the package. Contact to learn more about packages</p>
                <Link to="/contact" className="main_cta">Contact</Link>
              </div>
            </div>

            <div>

              <div className={styles.service_intro}>
                <h2>Family/Group shoot</h2>
              </div>

              <div className={styles.service_pricing}>
                <h3>Pricing</h3>
                <p>Price range start from 25,000 XAF. Custom Pricing. Contact to learn more</p>
                <Link to="/contact" className="main_cta">Contact</Link>
              </div>

            </div>

            <div>

              <div className={styles.service_intro}>
                <h2>Outdoor/Home shoot</h2>
              </div>

              <div className={styles.service_pricing}>
                <h3>Pricing</h3>
                <p>Price range start from 30,000 XAF. Custom Pricing. Contact to learn more</p>
                <Link to="/contact" className="main_cta">Contact</Link>
              </div>

            </div>

            <div>

              <div className={styles.service_intro}>
                <h2>Full event shoot</h2>
              </div>

              <div className={styles.service_pricing}>
                <h3>Pricing</h3>
                <p>Custom Pricing. Contact to learn more</p>
                <Link to="/contact" className="main_cta">Contact</Link>
              </div>

            </div>

          </div>
        </div>
      </section>

      <section className={styles.section_3}>
        <div>
          <p>Disclaimer: Displacement fee & transportation is not included in any pricing set & is determined by location</p>
        </div>
      </section>
    </>
  )
}

export default ServicesPage;