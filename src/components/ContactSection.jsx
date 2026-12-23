import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import OrnamentDivider from "./OrnamentDivider";

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export default function ContactSection({ prefilledDeity = "" }) {
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    message: prefilledDeity
      ? `Namaskaram, I would like to inquire about commissioning a handcrafted Panchaloha ${prefilledDeity} sculpture. Please share available dimensions, finishes, and timeline details.`
      : "",
  }));
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [headerRef, headerVisible] = useScrollReveal();
  const [panelRef, panelVisible] = useScrollReveal();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (
      !form.phone.trim() ||
      !/^[+]?[\d\s()-]{7,18}$/.test(form.phone.trim())
    ) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message =
        "Please share a brief note about your sculpture inquiry.";
    }
    return nextErrors;
  };

 
const handleSubmit = (e) => {
  e.preventDefault();

  // Validate form
  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setErrors({});

  // Prepare WhatsApp enquiry message
  const whatsappMessage = `
New Sculpture Enquiry

Name: ${form.name}

Phone: ${form.phone}

Email: ${form.email}

Message: ${form.message}

--------------------------------
Enquiry from Pancholoha Craft Website
  `.trim();

  // WhatsApp number
  const whatsappNumber = "918754859090";

  // Encode message
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  // Open WhatsApp
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
};


  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="pc-section pc-section--alt">
      <div className="container">
        <div
          ref={headerRef}
          className={`text-center mb-5 pc-reveal ${headerVisible ? "is-visible" : ""}`}
        >
          <span className="pc-eyebrow">Contact</span>
          <h2 className="pc-section-title">
            Begin Your{" "}
            <span className="text-gradient-gold">Sacred Commission</span>
          </h2>
          <p className="pc-section-subtitle">
            Private sanctum consultations, temple consecrations &amp; global
            shipping.
          </p>
          <OrnamentDivider />
          <p className="pc-section-lead">
            Reach out to our heritage foundry specialists to discuss dimensions,
            traditional iconography, custom inscriptions, and worldwide insured
            crating.
          </p>
        </div>

        <div
          ref={panelRef}
          className={`row g-4 g-lg-5 align-items-stretch pc-reveal ${
            panelVisible ? "is-visible" : ""
          }`}
        >
          {/* Studio Information Card */}
          <div className="col-lg-5">
            <div className="pc-contact-panel pc-corner-frame d-flex flex-column justify-content-between">
              <div>
                <h3
                  className="font-display text-cream mb-2"
                  style={{ fontSize: "1.35rem", letterSpacing: "0.06em" }}
                >
                  Heritage Atelier
                </h3>
                <p
                  className="text-cream-muted small mb-4"
                  style={{ lineHeight: 1.75 }}
                >
                  Every inquiry is personally guided by our sculpture curators
                  in dialogue with our master sthapatis.
                </p>

                <div className="pc-contact-item">
                  <span className="pc-contact-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <div
                      className="font-display text-gold-bright text-uppercase"
                      style={{ fontSize: "0.7rem", letterSpacing: "0.14em" }}
                    >
                      முகவரி:
                    </div>
                    <div className="text-cream-muted small mt-1">
                      New No. 64 / Old No. 20,
                      <br />
                      கூடலழகர் பெருமாள் கோவில்,
                      <br />
                      சொர்க்கவாசல் எதிரில்,
                      <br />
                      மேல வடம்போக்கி தெரு,
                      <br />
                      மதுரை – 625001.
                      <br />
                      <br />
                      Tamil Nadu, India
                    </div>
                  </div>
                </div>

                <div className="pc-contact-item">
                  <span className="pc-contact-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <div
                      className="font-display text-gold-bright text-uppercase"
                      style={{ fontSize: "0.7rem", letterSpacing: "0.14em" }}
                    >
                      தொலைபேசி எண்கள்:
                    </div>
                    <a
                      href="https://wa.me/919942278911"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream-muted small mt-1 d-inline-block text-decoration-none"
                    >
                      +91 99422 78911
                    </a>
                    <br />
                    <a
                      href="https://wa.me/918608610862"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream-muted small mt-1 d-inline-block text-decoration-none"
                    >
                      +91 - 86086 10862
                    </a>
                  </div>
                </div>

                <div className="pc-contact-item">
                  <span className="pc-contact-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <div
                      className="font-display text-gold-bright text-uppercase"
                      style={{ fontSize: "0.7rem", letterSpacing: "0.14em" }}
                    >
                      Concierge Insta Id
                    </div>

                    <a
                      href="https://www.instagram.com/madurai_meenakshi_metal_works/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream-muted small mt-1 d-inline-block text-decoration-none"
                    >
                      @madurai_meenakshi_metal_works
                    </a>
                  </div>
                </div>

                <div className="pc-contact-item">
                  <span className="pc-contact-icon" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div>
                    <div
                      className="font-display text-gold-bright text-uppercase"
                      style={{ fontSize: "0.7rem", letterSpacing: "0.14em" }}
                    >
                      Consultation Hours
                    </div>
                    <div className="text-cream-muted small mt-1">
                      Mon – Sat · 9:30 AM – 7:00 PM IST
                      <br />
                      Private video darshan by appointment
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="mt-4 pt-3 border-top"
                style={{ borderColor: "rgba(201,154,69,0.2)" }}
              >
                <p
                  className="font-serif fst-italic text-gold-bright mb-0"
                  style={{ fontSize: "1.05rem" }}
                >
                  “Each sculpture is cast once, consecrated in tradition, and
                  destined to endure for centuries.”
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form Panel */}
          <div className="col-lg-7">
            <div className="pc-contact-panel pc-corner-frame">
              {submitted ? (
                <div className="text-center py-5 h-100 d-flex flex-column align-items-center justify-content-center">
                  <span
                    className="pc-contact-icon mb-3"
                    style={{ width: 64, height: 64 }}
                    aria-hidden="true"
                  >
                    <CheckCircle2 size={30} />
                  </span>
                  <h3
                    className="font-display text-cream mb-2"
                    style={{ fontSize: "1.65rem", letterSpacing: "0.06em" }}
                  >
                    Inquiry Received
                  </h3>
                  <OrnamentDivider />
                  <p
                    className="text-cream-muted mb-4"
                    style={{ maxWidth: 440, lineHeight: 1.8 }}
                  >
                    Thank you,{" "}
                    <strong className="text-cream">{form.name}</strong>. Your
                    inquiry has been noted by our studio desk. A curator will
                    connect with you shortly at{" "}
                    <span className="text-gold-bright">{form.email}</span>.
                  </p>
                  <button
                    type="button"
                    className="pc-btn-outline"
                    onClick={handleReset}
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3
                    className="font-display text-cream mb-2"
                    style={{ fontSize: "1.35rem", letterSpacing: "0.06em" }}
                  >
                    Send an Inquiry
                  </h3>
                  <p className="text-cream-muted small mb-4">
                    Share your preferred deity, approximate height, or event
                    timeline below.
                  </p>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label
                        htmlFor="contact-name"
                        className="form-label pc-form-label"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        className={`form-control pc-input ${errors.name ? "is-invalid" : ""}`}
                        placeholder="Your full name"
                        value={form.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && (
                        <div className="pc-invalid-msg">{errors.name}</div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label
                        htmlFor="contact-phone"
                        className="form-label pc-form-label"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className={`form-control pc-input ${errors.phone ? "is-invalid" : ""}`}
                        placeholder="+91 98XXX XXXXX"
                        value={form.phone}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <div className="pc-invalid-msg">{errors.phone}</div>
                      )}
                    </div>

                    <div className="col-12">
                      <label
                        htmlFor="contact-email"
                        className="form-label pc-form-label"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        className={`form-control pc-input ${errors.email ? "is-invalid" : ""}`}
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <div className="pc-invalid-msg">{errors.email}</div>
                      )}
                    </div>

                    <div className="col-12">
                      <label
                        htmlFor="contact-message"
                        className="form-label pc-form-label"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows="5"
                        className={`form-control pc-input ${errors.message ? "is-invalid" : ""}`}
                        placeholder="Tell us about the sculpture you wish to commission (deity, size, finish, temple or home sanctum)..."
                        value={form.message}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.message)}
                      />
                      {errors.message && (
                        <div className="pc-invalid-msg">{errors.message}</div>
                      )}
                    </div>

                    <div className="col-12 pt-2">
                      <button
                        type="submit"
                        className="pc-btn-gold w-100 w-sm-auto"
                      >
                        Submit Inquiry
                        <Send size={15} />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
