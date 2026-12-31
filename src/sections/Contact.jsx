import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <section className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-heading">
      <div className="container">
        <h2 className="section-title" id="contact-heading">Ready to modernize your enterprise platforms?</h2>
        <p>
          Tell us about the systems you use today and what your team needs to do next.
        </p>
        <div className="contact-cta-group">
          <Link to="/contact" className="btn-contact-final">Schedule Consultation</Link>
          <a
            href="https://wa.me/919447261739?text=Hi%20NEORIZ%2C%20I%20would%20like%20to%20discuss%20a%20new%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-contact-whatsapp"
          >
            Direct WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
