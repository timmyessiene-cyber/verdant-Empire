import { Link } from "react-router-dom";
import logoVariant from '../assets/footer_logo.svg'

function Footer() {
  return (
    <>
      <footer>
        <div>

          <h1>Pictures that tell a story</h1>

          <div className="close">

            <div>
              <img src={logoVariant} alt='logo_variant' />

              <div>
                <p className="support_paragraph">SOCIALS</p>

                <div className="socials">
                  <Link to="https://www.facebook.com/share/1DCdkMt2F2/">
                    <svg>
                      <use href="../assets/sprite.svg#facebook-icon"></use>
                    </svg>
                  </Link>

                  <Link to="https://www.instagram.com/verdant.empire?igsh=b2d5cmZwNWtmODhr">
                    <svg>
                      <use href="../assets/sprite.svg#instagram-icon"></use>
                    </svg>
                  </Link>

                </div>
              </div>
            </div>

            <div className="links">
              <p className="support_paragraph">LINKS</p>

              <nav>
                <Link to="/">Home</Link>
                <Link to="/gallery">Gallery</Link>
                <Link to="/service">Service</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
              </nav>
            </div>

            <div className="support">
              <p className="support_paragraph">SUPPORT</p>

              <nav>
                <a href="#">Email</a>
                <a href="#">Whatsapp</a>
              </nav>
            </div>

            <div className="legal">
              <p className="support_paragraph">LEGAL</p>

              <nav>
                <a href="#">Privacy policy</a>
                <a href="#">Terms & conditions</a>
                <a href="#">Cookie policy</a>
                <a href="#">Terms of service</a>
              </nav>
            </div>

          </div>

        </div>

      </footer>
    </>
  )
};
export default Footer;
// may be one export per file, but we can have multiple exports in a file, but we can only have one default export per file. The default export is the one that will be imported when we import the file without specifying the name of the export. The named exports are the ones that will be imported when we import the file with specifying the name of the export.

//we don't have to separate the header and footer into separate files, we can have them in the same file. It is a matter of preference.