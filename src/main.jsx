import Information from "./Information.jsx";
import { information } from "./information";
import Local from "./Local.jsx";
import { localSlug } from "./locationData";
import { useLayoutEffect, useState, useRef } from "react";
import { ServicePage, Missing } from "./Editorial";
import { specialties } from "./services";
import { Approach } from "./Scenes";
import Campaign from "./Campaign";

import { ConsentBanner, useConsent } from "./consent";
import { Policy, LegalLinks } from "./Policy";
import { policies, calendly } from "./legal";

const services = [
  [
    "Acquisition",
    "Reach new shoppers",
    "We test campaign concepts, audiences and paid social ads to find what brings new shoppers to your store.",
    3,
  ],
  [
    "Conversion",
    "Turn visits into orders",
    "We follow the path from ad to checkout and test product pages, fit information and offers where shoppers hesitate.",
    4,
  ],
  [
    "Retention",
    "Earn the next order",
    "We build email and SMS journeys around what customers bought, from care tips to the next collection.",
    6,
  ],
  [
    "Scaling",
    "Protect your margins",
    "We use product margins, stock levels and repeat orders to decide where to increase your ad budget.",
    8,
  ],
];
const nav = [
  ["Agency", "agency"],
  ["Services", "services"],
  ["Process", "process"],
  ["Creative", "creative"],
  ["Approach", "approach"],
];
const pictures = [3, 6, 1, 4, 7, 2, 5, 8, 9];
function Word({ children }) {
  return (
    <span className="clip">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Thryve home">
      <picture>
        <source media="(max-width: 680px)" srcSet="/mark.svg" />
        <img src="/thryve.svg" alt="THRYVE" />
      </picture>
    </a>
  );
}
function Closing({ open }) {
  return (
    <section id="start" aria-labelledby="closing-title">
      <div className="posters" aria-hidden="true">
        {[6, 1, 4, 7, 5, 8, 8, 3, 3, 4, 9, 6, 2, 2, 9, 5].map((id, i) => (
          <img key={i} src={"/" + id + ".webp"} alt="" draggable="false" />
        ))}
        <canvas />
      </div>
      <p className="brief-note">
        Book a 30-minute call to talk through your collection.{" "}
        <a href="#process">See how we work.</a>
      </p>
      <h2 id="closing-title">
        Your next drop.
        <br />
        Let’s make
        <br />
        it (<Word>grow</Word>)
      </h2>
      <p className="invitation">
        Tell us what you’re launching and who it’s for.
      </p>
      <div className="closing-actions">
        <button className="pill" onClick={open} aria-haspopup="dialog">
          Start a project <span aria-hidden="true">→</span>
        </button>
        <a className="pill secondary" href="#services">
          Explore services <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

function Footer({ open, consent, detail }) {
  const base = detail ? "/" : "";
  return (
    <footer id="footer">
      <div className="footer-top">
        <div className="footer-lead">
          <h2>
            From first look
            <br />
            to repeat order
          </h2>
          <button onClick={open} aria-haspopup="dialog">
            Start a project ↗
          </button>
          <address>
            <span>Serving Delhi &amp; Noida</span>
            <a href="mailto:info@thhryve.com">info@thhryve.com</a>
            <a href="tel:+918002261848">+91 80022 61848</a>
          </address>
        </div>
        <div className="footer-column">
          <h3>Agency</h3>
          <a href={"/" + localSlug + "/"}>Delhi &amp; Noida</a>
          <a href="/about/">About Thryve</a>
          <a href="/contact/">Contact Thryve</a>
          <a href={base + "#process"}>Our process</a>
          <a href={base + "#approach"}>Our approach</a>
          <button onClick={open} aria-haspopup="dialog">
            Get in touch
          </button>
        </div>
        <div className="footer-column">
          <h3>Services</h3>
          {Object.entries(specialties).map(([path, service]) => (
            <a key={path} href={"/" + path + "/"}>
              {service.name}
            </a>
          ))}
        </div>
        <div className="footer-column">
          <h3>Campaign</h3>
          <a href={base + "#creative"}>Creative in motion</a>
          <a href={base + "#campaign"}>Sample brief</a>
          <a href={base + "#devices"}>On every screen</a>
          <a href={base + "#formats"}>Formats</a>
        </div>
        <div className="footer-column">
          <h3>Legal</h3>
          <LegalLinks consent={consent} />
        </div>
      </div>
      <a className="signature" href={base + "#home"} aria-label="Thryve home">
        <img src="/thryve-light.svg" alt="THRYVE" />
      </a>
      <div className="footer-base">
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} Thryve
        </span>
        <span>Creative marketing for fashion brands</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

function Booking({ dialog, active, onClose, consent }) {
  return (
    <dialog
      className={consent.choice === "accepted" ? "booking" : "booking gated"}
      ref={dialog}
      onClose={onClose}
      aria-labelledby="booking-title"
      data-lenis-prevent
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}
    >
      <div className="booking-panel">
        <div className="booking-bar">
          <h2 id="booking-title">Book a 30-minute call</h2>
          {consent.choice === "accepted" && (
            <a href={calendly} target="_blank" rel="noopener noreferrer">
              Open Calendly <span aria-hidden="true">↗</span>
            </a>
          )}
          <button
            type="button"
            aria-label="Close booking"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
        </div>
        {active &&
          (consent.choice === "accepted" ? (
            <iframe
              title="Schedule a 30-minute meeting with Thryve HQ"
              src={
                calendly +
                "?embed_domain=" +
                encodeURIComponent(window.location.hostname) +
                "&embed_type=Inline"
              }
            />
          ) : (
            <div className="booking-gate">
              <p>
                Book directly on Calendly without changing your cookie settings,
                or allow the calendar to open here.
              </p>
              <p>
                If you allow the calendar, Calendly receives your browser
                details and may set cookies. You can withdraw permission in the
                footer.{" "}
                <a href="/cookies/" target="_blank" rel="noopener">
                  Cookie policy ↗
                </a>
              </p>
              <div className="cookie-actions">
                <a href={calendly} target="_blank" rel="noopener noreferrer">
                  Open Calendly ↗
                </a>
                <button
                  type="button"
                  onClick={() => consent.choose("accepted")}
                >
                  Allow &amp; load here
                </button>
              </div>
            </div>
          ))}
      </div>
    </dialog>
  );
}

export function App({ consent, slug = "", setup }) {
  const [menu, toggle] = useState(false),
    [current, pick] = useState(0);
  const dialog = useRef();
  const [booking, setBooking] = useState(false);
  const open = () => {
    toggle(false);
    setBooking(true);
    dialog.current.showModal();
  };
  useLayoutEffect(() => {
    if (!slug) return setup(pick);
  }, [slug, setup]);
  return (
    <>
      {slug ? (
        <ServicePage slug={slug} open={open} />
      ) : (
        <>
          <header>
            <Brand />
            <nav className={menu ? "open" : ""}>
              {nav.map(([text, id]) => (
                <a href={"#" + id} key={id} onClick={() => toggle(false)}>
                  {text}
                </a>
              ))}
            </nav>
            <button className="end" onClick={open} aria-haspopup="dialog">
              Let’s talk
            </button>
            <button className="pill" onClick={open} aria-haspopup="dialog">
              Start a project <span>→</span>
            </button>
            <button
              className="menu"
              aria-expanded={menu}
              aria-label="Menu"
              onClick={() => toggle(!menu)}
            >
              {menu ? "×" : "☰"}
            </button>
          </header>
          <aside aria-hidden="true">
            <i />
          </aside>
          <main>
            <div id="home" className="sequence">
              <span id="agency" />
              <span id="services" />
              <span id="handoff" />
              <span id="process" />
              <span id="creative" />
              <span id="what-we-do" />
              <span id="campaign" />
              <span id="devices" />
              <span id="formats" />
              <div className="stage">
                <section className="hero">
                  <div className="orbit" aria-hidden="true">
                    <canvas />
                    {Array.from({ length: 99 }, (_, i) => (
                      <div key={i}>
                        <img src={"/" + pictures[i % 9] + ".webp"} alt="" />
                      </div>
                    ))}
                  </div>
                  <div className="intro">
                    <h1 aria-label="You make fashion. We make it grow.">
                      <span>
                        You make
                        <br />
                        fashion
                      </span>
                      <span>
                        We make
                        <br />
                        it (<Word>grow</Word>)
                      </span>
                    </h1>
                    <div className="steps">
                      <p>
                        Thryve is a creative marketing agency for fashion
                        brands in Delhi and Noida. We work entirely online.
                      </p>
                      <p>
                        We turn new collections into first orders and repeat
                        sales.
                      </p>
                      <a href="#services">Explore services ↓</a>
                    </div>
                  </div>
                </section>
                <section className="agency">
                  <article>
                    <h2>
                      Start with
                      <br />
                      the right <br />
                      people
                    </h2>
                    <p>Who buys your pieces, and what makes them come back?</p>
                    <p>
                      We use customer reviews and order history to decide which
                      pieces to feature and how to style them.
                    </p>
                    <a className="pill" href="#services">
                      Our services　→
                    </a>
                  </article>
                </section>

                <section className="services">
                  <div className="list">
                    {services.map(([name], i) => (
                      <button
                        className={i === current ? "active" : ""}
                        key={name}
                        onClick={() => window.goToService(i)}
                      >
                        {name}
                      </button>
                    ))}
                    <p key={current}>
                      {services[current][2]}
                      <a
                        className="more-service"
                        href={"/" + Object.keys(specialties)[current] + "/"}
                      >
                        Explore {services[current][0].toLowerCase()} →
                      </a>
                    </p>
                  </div>
                </section>
                <div className="ride">
                  <h2>From first look to (repeat) order</h2>
                </div>
                <Campaign services={services} open={open} />
              </div>
            </div>
            <Approach open={open} />
            <Closing open={open} />
          </main>
        </>
      )}
      <Footer detail={!!slug} open={open} consent={consent} />
      <Booking
        dialog={dialog}
        active={booking}
        consent={consent}
        onClose={() => setBooking(false)}
      />
    </>
  );
}

export function Site({ slug, setup }) {
  const consent = useConsent();
  if (
    slug &&
    !Object.hasOwn(policies, slug) &&
    !Object.hasOwn(specialties, slug) && !Object.hasOwn(information, slug) && slug !== localSlug
  )
    return <Missing />;
  return (
    <>
      {Object.hasOwn(information, slug) ? <Information slug={slug} /> : slug === localSlug ? <Local /> : Object.hasOwn(policies, slug) ? (
        <Policy slug={slug} consent={consent} />
      ) : (
        <App consent={consent} slug={slug} setup={setup} />
      )}
      <ConsentBanner consent={consent} />
    </>
  );
}
