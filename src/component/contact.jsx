import styles from './contact.module.css'

function ContactPage() {
  return (
    <>
      <section className="section_1">
        <div>

          <div className={styles.heading}>
            <h1>CONTACT</h1>
            {/* <button class=>Contact</button> */}
          </div>

          <div className={styles.intro}>
            <div className={styles.contact_list}>

              <h2>Let's <span>talk</span></h2>

              <div className="event_list">
                <div>
                  <p>Whatsapp</p>
                </div>

                <div>
                  <p>Email</p>
                </div>

                <div>
                  <p>Call</p>
                </div>
              </div>
            </div>

            <div className={styles.socials_location}>
              <p>Socials</p>

              <div className="event_list">
                <div>
                  <p>Instagram</p>
                </div>

                <div>
                  <p>Facebook</p>
                </div>

              </div>

              <p>Location - Jouvence, Yaoundé, Cameroon. Displacement fees & transportation are not included in any pricing set & are determined by location</p>
            </div>

          </div>

        </div>
      </section >
    </>
  )
}

export default ContactPage;