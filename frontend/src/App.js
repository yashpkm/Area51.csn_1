import "@/App.css";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import {
  ArrowUpRight,
  Clock3,
  Instagram,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const LOGO_URL = "/logo-transparent.png";

const VENUE_IMAGES = {
  hero: "/media/hero-bg.jpg",
  aboutBackdrop: "/media/about-bg.jpg",
  outdoorCourt: "/media/outdoor-court.jpg",
  indoorCourt: "/media/indoor-court.jpg",
  snooker: "/media/snooker.jpg",
  cafe: "/media/cafe.jpg",
};

const GALLERY_IMAGES = [
  {
    src: "/media/gallery-1.jpg",
    thumb: "/media/gallery-1-thumb.jpg",
    caption: "Lantern-lit entrance lane",
  },
  {
    src: "/media/gallery-2.jpg",
    thumb: "/media/gallery-2-thumb.jpg",
    caption: "Outdoor pickleball under lights",
  },
  {
    src: "/media/gallery-3.jpg",
    thumb: "/media/gallery-3-thumb.jpg",
    caption: "Indoor pickleball arena",
  },
  {
    src: "/media/gallery-4.jpg",
    thumb: "/media/gallery-4-thumb.jpg",
    caption: "Premium snooker area",
  },
  {
    src: "/media/gallery-5.jpg",
    thumb: "/media/gallery-5-thumb.jpg",
    caption: "Snooker space by night",
  },
  {
    src: "/media/gallery-6.jpg",
    thumb: "/media/gallery-6-thumb.jpg",
    caption: "Game ➜ Set ➜ Sip mood",
  },
  {
    src: "/media/gallery-7.jpg",
    thumb: "/media/gallery-7-thumb.jpg",
    caption: "Late-night cafe vibe",
  },
];

const AMENITIES = [
  {
    title: "Pickleball Indoor & Outdoor",
    description:
      "Fast games in an indoor arena plus open-air night sessions under lit courts.",
    image: VENUE_IMAGES.outdoorCourt,
    imagePosition: "center 78%",
  },
  {
    title: "All-Day & Late-Night Cafe",
    description:
      "Post-game hangs, conversations, and chill seating that keeps the vibe alive.",
    image: VENUE_IMAGES.cafe,
  },
  {
    title: "Snooker Area",
    description:
      "Dedicated snooker space with a focused, premium setup for long sessions.",
    image: VENUE_IMAGES.snooker,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "First time I came here was after a QR scan. Now this is our fixed night spot.",
    by: "Student group, CSN",
  },
  {
    quote:
      "You won’t expect this vibe so close to town. Hidden, but worth every visit.",
    by: "Weekend players",
  },
  {
    quote:
      "Pickleball + cafe + snooker in one place feels unfairly good for nearby folks.",
    by: "Area 51 regular",
  },
];

const whatsappMessage = encodeURIComponent(
  "Hey Area 51, I want to visit and check availability.",
);
const WHATSAPP_LINK = `https://api.whatsapp.com/send?phone=918888921338&text=${whatsappMessage}`;
const INSTAGRAM_LINK = "https://www.instagram.com/area51_csn/";
const MAP_LINK =
  "https://www.google.com/maps/place/Area+51/@19.8589153,75.3147822,656m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bdb999d5835be75:0x9344ecf60e50cc5c!8m2!3d19.8589103!4d75.3173571!16s%2Fg%2F11x_qccscx";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const ProgressiveGalleryImage = ({
  src,
  thumb,
  alt,
  dataTestId,
  thumbTestId,
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="progressive-image" data-testid={`${dataTestId}-wrapper`}>
      <img
        src={thumb}
        alt=""
        aria-hidden="true"
        className={`progressive-thumb ${loaded ? "is-loaded" : ""}`}
        data-testid={thumbTestId}
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        sizes="(max-width: 620px) 100vw, (max-width: 1040px) 50vw, 25vw"
        className={`progressive-full ${loaded ? "is-loaded" : ""}`}
        onLoad={() => setLoaded(true)}
        data-testid={dataTestId}
      />
    </div>
  );
};

const Home = () => {
  return (
    <div className="area51-page" data-testid="area51-page">
      <div className="noise-layer" data-testid="area51-noise-layer" />

      <nav className="top-nav" data-testid="top-navigation">
        <div className="content-wrap nav-inner">
          <a href="#hero" className="logo-tag" data-testid="nav-logo-link">
            AREA 51
          </a>
          <div className="top-nav-links" data-testid="top-navigation-links">
            <a href="#about" data-testid="nav-about-link">
              About
            </a>
            <a href="#amenities" data-testid="nav-amenities-link">
              Amenities
            </a>
            <a href="#gallery" data-testid="nav-gallery-link">
              Gallery
            </a>
            <a href="#contact" data-testid="nav-contact-link">
              Contact
            </a>
          </div>
          <a
            className="nav-whatsapp"
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-whatsapp-link"
          >
            <MessageCircle size={16} /> Chat
          </a>
        </div>
      </nav>

      <header className="hero-section" id="hero" data-testid="hero-section">
        <img
          src={VENUE_IMAGES.hero}
          alt="Area 51 entrance sign"
          className="hero-background"
          loading="eager"
          fetchPriority="high"
          data-testid="hero-background-image"
        />
        <div className="hero-overlay" data-testid="hero-overlay" />
        <div className="content-wrap hero-content">
          <motion.img
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            src={LOGO_URL}
            alt="Area 51 Play Chill logo"
            className="hero-logo"
            loading="eager"
            fetchPriority="high"
            data-testid="hero-logo-image"
          />
          <p className="class-label" data-testid="hero-classified-label">
            CLASSIFIED LOCATION • NEAR TOWN • CSN
          </p>
          <h1 data-testid="hero-main-heading">Area 51</h1>
          <p className="hero-subtext" data-testid="hero-sub-heading">
            A secret spot near town where games, cafe nights, and after-hours
            vibes meet. If you haven’t been here yet, you’re already missing the
            story.
          </p>
          <div className="hero-ctas" data-testid="hero-cta-group">
            <Button
              asChild
              className="btn-primary-a51"
              data-testid="hero-whatsapp-cta-button"
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-whatsapp-cta-link"
              >
                <MessageCircle size={18} /> Message on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="btn-secondary-a51"
              data-testid="hero-gallery-cta-button"
            >
              <a href="#gallery" data-testid="hero-gallery-cta-link">
                See the vibe <ArrowUpRight size={16} />
              </a>
            </Button>
          </div>
          <div className="hero-points" data-testid="hero-key-points">
            <span data-testid="hero-point-pickleball">Indoor & Outdoor Courts</span>
            <span data-testid="hero-point-cafe">All Day + Late Night Cafe</span>
            <span data-testid="hero-point-snooker">Snooker Area</span>
          </div>
        </div>
      </header>

      <div className="restricted-strip" data-testid="restricted-strip">
        <Marquee speed={40} gradient={false}>
          <span className="restricted-copy" data-testid="restricted-strip-text">
            RESTRICTED AREA • AUTHORIZED VIBE ONLY • PLAY • CHILL • VIBE & REPEAT
            •
          </span>
        </Marquee>
      </div>

      <main data-testid="main-content">
        <motion.section
          id="about"
          className="section about-section-themed"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          data-testid="about-section"
        >
          <img
            src={VENUE_IMAGES.aboutBackdrop}
            alt="Area 51 ambience lights"
            className="about-background-image"
            loading="lazy"
            decoding="async"
            data-testid="about-background-image"
          />
          <div className="about-background-overlay" data-testid="about-background-overlay" />

          <div className="content-wrap about-grid">
            <div className="about-copy">
              <p className="section-kicker" data-testid="about-kicker">
                SECRET SPOT NEAR THE TOWN
              </p>
              <h2 data-testid="about-heading">Not too far. Not too obvious.</h2>
              <p data-testid="about-description">
                Area 51 is built for curious people who want more than another
                ordinary hangout. Scan. Discover. Pull up with friends.
              </p>
              <p className="about-note" data-testid="about-fomo-note">
                Everyone will ask where this place was when they see your stories.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="amenities"
          className="section"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          data-testid="amenities-section"
        >
          <div className="content-wrap">
            <p className="section-kicker" data-testid="amenities-kicker">
              WHAT AREA 51 OFFERS
            </p>
            <h2 data-testid="amenities-heading">Amenities you actually want</h2>

            <div className="amenity-grid" data-testid="amenities-grid">
              {AMENITIES.map((amenity, index) => (
                <motion.article
                  whileHover={{ y: -4 }}
                  key={amenity.title}
                  className="amenity-card"
                  data-testid={`amenity-card-${index + 1}`}
                >
                  <img
                    src={amenity.image}
                    alt={amenity.title}
                    loading="lazy"
                    decoding="async"
                    style={
                      amenity.imagePosition
                        ? { objectPosition: amenity.imagePosition }
                        : undefined
                    }
                    data-testid={`amenity-image-${index + 1}`}
                  />
                  <div className="amenity-content">
                    <h3 data-testid={`amenity-title-${index + 1}`}>{amenity.title}</h3>
                    <p data-testid={`amenity-description-${index + 1}`}>
                      {amenity.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="gallery"
          className="section"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          data-testid="gallery-section"
        >
          <div className="content-wrap">
            <p className="section-kicker" data-testid="gallery-kicker">
              REAL SHOTS
            </p>
            <h2 data-testid="gallery-heading">What your night can look like</h2>
            <div className="gallery-grid" data-testid="gallery-grid">
              {GALLERY_IMAGES.map((item, index) => (
                <figure
                  className="gallery-item"
                  key={item.src}
                  data-testid={`gallery-item-${index + 1}`}
                >
                  <ProgressiveGalleryImage
                    src={item.src}
                    thumb={item.thumb}
                    alt={item.caption}
                    dataTestId={`gallery-image-${index + 1}`}
                    thumbTestId={`gallery-image-thumb-${index + 1}`}
                  />
                  <figcaption data-testid={`gallery-caption-${index + 1}`}>
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="testimonials"
          className="section"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          data-testid="testimonials-section"
        >
          <div className="content-wrap">
            <p className="section-kicker" data-testid="testimonials-kicker">
              CONFIDENTIAL REVIEWS
            </p>
            <h2 data-testid="testimonials-heading">Heard from people who found it</h2>
            <div className="testimonial-grid" data-testid="testimonials-grid">
              {TESTIMONIALS.map((item, index) => (
                <article
                  key={item.quote}
                  className="testimonial-card"
                  data-testid={`testimonial-card-${index + 1}`}
                >
                  <p data-testid={`testimonial-quote-${index + 1}`}>{item.quote}</p>
                  <span data-testid={`testimonial-author-${index + 1}`}>{item.by}</span>
                </article>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="contact"
          className="section section-contact"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          data-testid="contact-section"
        >
          <div className="content-wrap contact-grid">
            <div className="contact-card" data-testid="contact-info-card">
              <p className="section-kicker" data-testid="contact-kicker">
                FIND THE SPOT
              </p>
              <h2 data-testid="contact-heading">Ready to unlock Area 51?</h2>

              <div className="contact-line" data-testid="contact-address-row">
                <MapPin size={18} />
                <p data-testid="contact-address-text">
                  Area 51, A-14, near Railway Station MIDC, CSN, Maharashtra
                  431005
                </p>
              </div>

              <div className="contact-line" data-testid="contact-timing-row">
                <Clock3 size={18} />
                <p data-testid="contact-timing-text">Open till late nights</p>
              </div>

              <div className="contact-line" data-testid="contact-instagram-row">
                <Instagram size={18} />
                <a
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-instagram-text"
                >
                  @area51_csn
                </a>
              </div>

              <div className="contact-actions" data-testid="contact-actions-group">
                <a
                  href={INSTAGRAM_LINK}
                  className="contact-action"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-instagram-link"
                >
                  Instagram @area51_csn <ArrowUpRight size={15} />
                </a>
                <a
                  href={MAP_LINK}
                  className="contact-action"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-map-link"
                >
                  Open Location <ArrowUpRight size={15} />
                </a>
                <a
                  href={WHATSAPP_LINK}
                  className="contact-action"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-whatsapp-link"
                >
                  WhatsApp +91 8888921338 <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <a
        href={WHATSAPP_LINK}
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-whatsapp-button"
      >
        <MessageCircle size={18} />
        Book on WhatsApp
      </a>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
