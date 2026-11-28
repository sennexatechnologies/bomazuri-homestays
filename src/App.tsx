import { useEffect, useState } from "react";
import { EnquiryForm } from "./EnquiryForm";
import { Gallery, Lightbox, Modal, PhotoLabel, Picture, type GalleryPhoto } from "./Gallery";
import { Icon } from "./Icon";
import { defaultContent, loadContent, type SiteContent, type Stay } from "./site-content";
import { whatsappHref } from "./enquiry";

const links = [
  ["Home", "home"],
  ["Our Stays", "stays"],
  ["Gallery", "gallery"],
  ["About", "about"],
  ["Contact", "contact"],
];

const features = [
  ["key", "Privacy", "Your own private space, with room to relax at your own pace."],
  ["kitchen", "Self-catering", "Fully equipped kitchens for a cup of tea or a meal together."],
  ["wifi", "Stay connected", "Wi-Fi for getting work done or winding down."],
  ["car", "Free parking", "Complimentary parking on the premises."],
  ["sofa", "Everyday comfort", "Furnished bedrooms and welcoming living spaces."],
  ["pin", "In Tala", "Convenient access to Tala Town in Machakos County."],
];

function Wordmark({ label }: { label: string }) {
  return (
    <a className="wordmark" href="#home" aria-label={`${label} — Home`}>
      <svg
        className="brand-mark"
        aria-hidden="true"
        width="38"
        height="42"
        viewBox="0 0 44 48"
        fill="none"
      >
        <path
          d="M4 23 22 7l18 16M8 21v20h28V21M17 41V30a5 5 0 0 1 10 0v11M4 41h36"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="18.5" r="2.3" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <span>
        <strong>{label.replace(/ Homestays$/, "")}</strong>
        <small>Homestays</small>
      </span>
    </a>
  );
}

function Navigation({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => window.location.hash.slice(1) || "home");

  useEffect(() => {
    const syncHash = () => setActive(window.location.hash.slice(1) || "home");
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <header className="site-header">
      <div className="shell nav-shell">
        <Wordmark label={name} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a
            className="button button--primary nav-book"
            href="#enquire"
            onClick={() => setOpen(false)}
          >
            Book Your Stay <Icon name="diagonal" size={16} />
          </a>
          <button
            type="button"
            className="icon-button nav-toggle"
            aria-controls="mobile-navigation"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>
      <nav
        className="mobile-nav"
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {links.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
            <Icon name="diagonal" size={16} />
          </a>
        ))}
      </nav>
    </header>
  );
}

function StayFacts({ stay }: { stay: Stay }) {
  return (
    <ul className="stay-facts">
      <li>
        <Icon name="house" size={17} />
        {stay.bedrooms} {stay.bedrooms === 1 ? "bedroom" : "bedrooms"}
      </li>
      <li>
        <Icon name="users" size={17} />
        Up to {stay.capacity} guests
      </li>
      <li>
        <Icon name="bed" size={18} />
        {stay.beds}
      </li>
    </ul>
  );
}

function StayCard({ stay, number, open }: { stay: Stay; number: number; open: () => void }) {
  const cover = stay.photos[0];
  return (
    <article className="stay-card" id={`stay-${stay.id}`}>
      <div className="stay-media media">
        {cover && (
          <>
            <Picture photo={cover} />
            <PhotoLabel photo={cover} />
          </>
        )}
        <span className="stay-number">Stay {String(number).padStart(2, "0")}</span>
      </div>
      <div className="stay-content">
        <StayFacts stay={stay} />
        <h3>{stay.name}</h3>
        <p>{stay.description}</p>
        <button
          className="text-link"
          type="button"
          onClick={open}
          aria-label={`Explore this stay: ${stay.shortName}`}
        >
          Explore This Stay <Icon name="arrow" size={18} />
        </button>
      </div>
    </article>
  );
}

function StayDetail({
  stay,
  close,
  openPhoto,
  enquire,
}: {
  stay: Stay;
  close: () => void;
  openPhoto: (photos: GalleryPhoto[], index: number) => void;
  enquire: () => void;
}) {
  const photos = stay.photos.map((photo) => ({ ...photo, stayName: stay.shortName }));
  return (
    <Modal title={stay.name} style="stay-modal" onClose={close}>
      {photos[0] && (
        <div className="stay-modal-cover media">
          <Picture photo={photos[0]} />
          <PhotoLabel photo={photos[0]} />
        </div>
      )}
      <div className="modal-copy">
        <p className="eyebrow">
          <span /> Our stays
        </p>
        <h2>{stay.name}</h2>
        <StayFacts stay={stay} />
        <p>{stay.description}</p>
        <h3>Amenities</h3>
        <ul className="amenity-list">
          {stay.amenities.map((amenity) => (
            <li key={amenity}>
              <Icon name="check" size={16} />
              {amenity}
            </li>
          ))}
        </ul>
        {photos.length > 0 && (
          <>
            <h3>Explore the spaces</h3>
            <div className="stay-thumbs">
              {photos.map((photo, index) => (
                <button
                  className="media"
                  type="button"
                  key={photo.src}
                  onClick={() => openPhoto(photos, index)}
                  aria-label={`View ${photo.category.toLowerCase()} image`}
                >
                  <Picture photo={photo} />
                  <PhotoLabel photo={photo} />
                </button>
              ))}
            </div>
          </>
        )}
        <a className="button button--primary" href="#enquire" onClick={enquire}>
          Enquire about this stay <Icon name="arrow" size={18} />
        </a>
      </div>
    </Modal>
  );
}

function Location({ site }: { site: SiteContent }) {
  const [showMap, setShowMap] = useState(false);
  const query = encodeURIComponent(site.mapQuery);
  return (
    <section className="section location-section" id="contact" aria-labelledby="location-title">
      <div className="shell editorial location-layout">
        <div className="editorial-copy">
          <p className="eyebrow">
            <span /> Find us
          </p>
          <h2 id="location-title">
            Find your way to <em>BomaZuri.</em>
          </h2>
          <p className="location-line">
            <Icon name="pin" size={20} /> {site.locality}, {site.region}
          </p>
          <p>
            Make {site.locality} your base when visiting Machakos County. The map shows the general
            area; ask for property-specific directions when you enquire.
          </p>
          <div className="location-actions">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
              target="_blank"
              rel="noopener noreferrer"
              className="button button--primary"
            >
              Get Directions <Icon name="diagonal" size={17} />
            </a>
            <a className="text-link" href="#enquire">
              Contact us <Icon name="arrow" size={17} />
            </a>
          </div>
        </div>
        <div className="map-box">
          {showMap ? (
            <iframe
              title={`Google Maps — ${site.mapLabel}`}
              src={`https://maps.google.com/maps?q=${query}&z=13&output=embed`}
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          ) : (
            <>
              <svg
                className="map-art"
                viewBox="0 0 620 420"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <rect width="620" height="420" fill="#e4e6d9" />
                <g fill="#cdd5bd">
                  <path d="m0 30 90 9 49 61-26 76L0 210ZM426 0l44 82 89 17 61-40V0ZM449 295l97-43 74 21v147H410Z" />
                  <path d="m78 297 107-24 52 78-11 69H0v-67Z" />
                </g>
                <g fill="none" stroke="#f6f3e9" strokeWidth="6">
                  <path d="M-20 239C99 253 175 151 285 151s115 118 350 63M140-15c25 67 109 83 123 171s-21 165 82 285M392-15c-3 111-36 183-71 235s-49 135-51 210M-13 113c130-12 163 34 223 84s127 105 414 149M541-10c25 120-64 217-76 285s34 97 32 157" />
                </g>
                <g fill="none" stroke="#b8c29d" strokeWidth="2" strokeDasharray="4 8">
                  <path d="M-10 320C147 302 205 199 329 200s195 32 302-63M359-10c30 84 30 156-42 242s-34 134 64 200" />
                </g>
                <path
                  d="M-10 357c153-31 143-143 288-152s235 17 367-100"
                  fill="none"
                  stroke="#fcfbf1"
                  strokeWidth="13"
                />
                <path
                  d="M-10 357c153-31 143-143 288-152s235 17 367-100"
                  fill="none"
                  stroke="#b9ad84"
                  strokeWidth="2"
                />
              </svg>
              <span className="map-caption">Area illustration · Not to scale</span>
              <div className="map-marker">
                <span>
                  <Icon name="pin" size={27} />
                </span>
                <strong>{site.mapLabel}</strong>
              </div>
              <button className="button map-load" type="button" onClick={() => setShowMap(true)}>
                Load Google Map <Icon name="diagonal" size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

type Policy = "privacy" | "terms";

function Footer({
  site,
  openStay,
  openPolicy,
}: {
  site: SiteContent;
  openStay: (stay: Stay) => void;
  openPolicy: (policy: Policy) => void;
}) {
  const whatsapp = site.demo ? undefined : whatsappHref(site.whatsapp);
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-intro">
            <Wordmark label={site.name} />
            <p>
              Thoughtfully furnished private accommodation in {site.locality}. A place to feel at
              home, away from home.
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h2>Our stays</h2>
            {site.stays.map((stay) => (
              <button key={stay.id} type="button" onClick={() => openStay(stay)}>
                {stay.shortName}
              </button>
            ))}
            <a href="#enquire">Reservation enquiry</a>
          </div>
          <div>
            <h2>Get in touch</h2>
            <p className="footer-location">
              <Icon name="pin" size={17} />{" "}
              <span>
                {site.locality}, {site.region}
              </span>
            </p>
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" size={17} /> WhatsApp: {site.whatsapp}{" "}
                <Icon name="diagonal" size={13} />
              </a>
            ) : (
              <a href="#enquire">
                <Icon name="chat" size={17} /> WhatsApp enquiry{" "}
                {site.demo && <small>(preview)</small>}
              </a>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {site.name}.
          </p>
          <div>
            <button type="button" onClick={() => openPolicy("privacy")}>
              Privacy policy
            </button>
            <button type="button" onClick={() => openPolicy("terms")}>
              Terms &amp; conditions
            </button>
          </div>
          {site.demo && <p className="demo-watermark">Website Concept by Sennexa Technologies</p>}
        </div>
      </div>
    </footer>
  );
}

function PolicyContent({ policy, demo }: { policy: Policy; demo: boolean }) {
  return policy === "privacy" ? (
    <>
      <p>
        Details entered into the enquiry form are held in this browser tab. This website does not
        store or send your enquiry automatically. If you continue to WhatsApp, the prepared text is
        passed to WhatsApp; you decide whether to send it to the host.
      </p>
      <p>
        This site loads typefaces from Google Fonts. Opening the interactive map also connects your
        browser to Google. WhatsApp and Google handle information under their own privacy policies.
        Please do not include sensitive information in your message.
      </p>
    </>
  ) : (
    <>
      <p>
        An enquiry is not a reservation. The host must confirm availability, applicable rates and
        any stay terms directly with you before a reservation is made. This website does not collect
        payment.
      </p>
      {demo && (
        <p>
          This is a private website concept. Illustrative images are not photographs of BomaZuri,
          and no enquiry is sent from this demonstration.
        </p>
      )}
    </>
  );
}

export default function App() {
  const [site, setSite] = useState(defaultContent);
  const [property, setProperty] = useState<Stay | null>(null);
  const [enquiryProperty, setEnquiryProperty] = useState<{ id: string } | null>(null);
  const [lightbox, setLightbox] = useState<{ photos: GalleryPhoto[]; index: number } | null>(null);
  const [policy, setPolicy] = useState<Policy | null>(null);

  useEffect(() => {
    let current = true;
    loadContent()
      .then((content) => {
        if (current) setSite(content);
      })
      .catch(() => {});
    return () => {
      current = false;
    };
  }, []);

  function openEnquiry(stay: Stay) {
    setEnquiryProperty({ id: stay.id });
    setProperty(null);
    requestAnimationFrame(() => {
      document.getElementById("enquire")?.scrollIntoView();
      document.getElementById("enquiry-stay")?.focus({ preventScroll: true });
    });
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation name={site.name} />
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-image">
            <Picture photo={site.hero} priority />
          </div>
          <div className="hero-shade" />
          <div className="shell hero-shell">
            <div className="hero-copy">
              <p className="hero-location">
                <Icon name="pin" size={18} /> {site.locality}, {site.region}
              </p>
              <h1 id="hero-title">
                A place to feel
                <br className="hero-break" /> at home,
                <br className="hero-break" /> <em>away from home.</em>
              </h1>
              <p className="hero-description">
                Thoughtfully furnished private stays in Tala, offering the comfort, privacy and
                convenience you need to make every stay worthwhile.
              </p>
              <div className="hero-actions">
                <a className="button button--hero" href="#stays">
                  Explore Our Stays <Icon name="arrow" size={18} />
                </a>
                <a className="button button--outline" href="#enquire">
                  Make an Enquiry <Icon name="diagonal" size={16} />
                </a>
              </div>
            </div>
            <a className="hero-scroll" href="#about">
              <span /> Discover BomaZuri
            </a>
          </div>
          <PhotoLabel photo={site.hero} />
        </section>

        <section className="section intro-section" id="about" aria-labelledby="welcome-title">
          <div className="shell editorial">
            <div className="editorial-copy">
              <p className="eyebrow">
                <span /> Your home in Tala
              </p>
              <h2 id="welcome-title">
                Welcome to
                <br /> <em>BomaZuri.</em>
              </h2>
              <p>
                Whether you’re visiting for work, spending time with family or simply looking for a
                peaceful change of scenery, BomaZuri offers comfortable private accommodation
                designed to make you feel at ease.
              </p>
              <a className="text-link" href="#stays">
                Find your kind of stay <Icon name="arrow" size={18} />
              </a>
            </div>
            <figure className="welcome-figure">
              <div className="media">
                <Picture photo={site.welcome} />
                <PhotoLabel photo={site.welcome} />
              </div>
              <figcaption>
                <span>
                  {site.welcome.concept
                    ? "A visual concept, not the property"
                    : "BomaZuri Homestays"}
                </span>
                <span>{site.locality}, Kenya</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section stays-section" id="stays" aria-labelledby="stays-title">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  <span /> The stay collection
                </p>
                <h2 id="stays-title">
                  Two stays. <em>Your pace.</em>
                </h2>
              </div>
              <p>
                Two private homes in Tala. Choose a quiet retreat for one or two, or make room for a
                little more company.
              </p>
            </div>
            <div className="stay-grid">
              {site.stays.map((stay, index) => (
                <StayCard
                  key={stay.id}
                  stay={stay}
                  number={index + 1}
                  open={() => setProperty(stay)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section experience-section" aria-labelledby="experience-title">
          <div className="shell">
            <div className="center-heading">
              <p className="eyebrow">
                <span /> The BomaZuri experience
              </p>
              <h2 id="experience-title">
                Comfort in the <em>little things.</em>
              </h2>
            </div>
            <div className="feature-grid">
              {features.map(([icon, title, text]) => (
                <article key={title} className="feature">
                  <div className="feature-icon">
                    <Icon name={icon} size={25} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Gallery stays={site.stays} open={(photos, index) => setLightbox({ photos, index })} />

        <section className="hospitality" aria-labelledby="hospitality-title">
          <div className="shell center-heading">
            <p className="eyebrow">
              <span /> The spirit of BomaZuri
            </p>
            <h2 id="hospitality-title">
              Experiences that <em>feel like home.</em>
            </h2>
            <p>
              Have breakfast when you like, settle in after a day out, and spend time together in a
              space that’s yours for the stay.
            </p>
          </div>
        </section>

        <Location site={site} />

        <section className="section enquiry-section" id="enquire" aria-labelledby="enquiry-title">
          <div className="shell enquiry-layout">
            <div className="enquiry-intro">
              <p className="eyebrow">
                <span /> Reservation enquiries
              </p>
              <h2 id="enquiry-title">
                Your next stay <em>starts here.</em>
              </h2>
              <p>
                Tell us a little about your plans and we’ll help you enquire about the right
                accommodation.
              </p>
              <div className="enquiry-explainer">
                <Icon name="chat" size={24} />
                <div>
                  <h3>Enquire directly</h3>
                  <p>
                    Review your details before continuing to WhatsApp. Availability and rates are
                    confirmed by the host, not by this form.
                  </p>
                </div>
              </div>
            </div>
            <EnquiryForm
              site={site}
              property={enquiryProperty}
              openPrivacy={() => setPolicy("privacy")}
            />
          </div>
        </section>
      </main>

      <Footer site={site} openStay={setProperty} openPolicy={setPolicy} />
      {property && (
        <StayDetail
          stay={property}
          close={() => setProperty(null)}
          openPhoto={(photos, index) => setLightbox({ photos, index })}
          enquire={() => openEnquiry(property)}
        />
      )}
      {lightbox && (
        <Lightbox
          photos={lightbox.photos}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
      {policy && (
        <Modal
          title={policy === "privacy" ? "Privacy policy" : "Terms and conditions"}
          onClose={() => setPolicy(null)}
        >
          <div className="modal-copy policy-copy">
            <p className="eyebrow">
              <span /> Guest information
            </p>
            <h2>{policy === "privacy" ? "Privacy policy" : "Terms and conditions"}</h2>
            <PolicyContent policy={policy} demo={site.demo} />
          </div>
        </Modal>
      )}
    </>
  );
}
