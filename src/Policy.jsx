import { useLayoutEffect } from "react";
import { calendly, policies } from "./legal";
import { pointerWake } from "./wake";
import { pageWake } from "./pageWake";

export function LegalLinks({ consent, current }) {
  return (
    <>
      {Object.entries(policies).map(([slug, title]) => (
        <a
          key={slug}
          href={"/" + slug + "/"}
          aria-current={current === slug ? "page" : undefined}
        >
          {title}
        </a>
      ))}
      {consent.settings && (
        <button type="button" onClick={consent.settings}>
          Cookie settings
        </button>
      )}
    </>
  );
}

function CalendlyNotice() {
  return (
    <a href="https://calendly.com/legal/privacy-notice" rel="noreferrer">
      Calendly’s privacy notice
    </a>
  );
}

function Contact() {
  return (
    <div className="legal-contact">
      <strong>Thryve</strong>
      <span>Sole proprietorship based in India</span>
      <a href="mailto:info@thhryve.com">info@thhryve.com</a>
      <a href="tel:+918002261848">+91 80022 61848</a>
    </div>
  );
}

function Privacy() {
  return (
    <>
      <p>
        Thryve is a sole proprietorship based in India. We are responsible for
        the information we collect through this website to explain our services
        and arrange introductory calls. This policy covers your visit, booking
        and follow-up enquiries.
      </p>
      <h2>When you browse</h2>
      <p>
        Our hosting and delivery providers, OpenAI and Cloudflare, may process
        your IP address, browser details, requested pages, timestamps and access
        information. They use this information to deliver pages, manage access,
        detect abuse and diagnose errors.
      </p>
      <p>
        The campaign examples and mouse effects run in your browser. Thryve’s
        site code keeps pointer movements in memory for the animation and sends
        no pointer history to a server. We run no advertising pixels or
        analytics tools on these pages.
      </p>
      <h2>When you arrange a call</h2>
      <p>
        We use Calendly for scheduling. It receives your IP address and browser
        details when you visit its site or load its calendar here. The embedded
        version also receives this site’s domain. You control the embed in{" "}
        <a href="/cookies/">Cookie settings</a>. See <CalendlyNotice /> for more
        information.
      </p>
      <p>
        When you book, Calendly collects the details you submit, which may
        include your name, email address, time zone, meeting time and notes.
        Thryve and the calendar and email services involved receive the
        information needed to arrange the call, send updates and respond to your
        enquiry. Booking a call does not subscribe you to a marketing list.
      </p>
      <h2>When you email or call us</h2>
      <p>
        We use your name, contact details, message and any project information
        you provide to respond, prepare proposals or address a concern. Please
        leave personal customer lists, passwords and payment information out of
        enquiries and booking notes.
      </p>
      <h2>Why we use this information</h2>
      <p>
        Where a legal basis is required, we rely on consent to load the optional
        calendar, our legitimate interests in operating a secure site and
        handling business enquiries, and steps you request before entering a
        contract. We may also need to keep records to meet legal obligations.
      </p>
      <h2>Providers and international transfers</h2>
      <p>
        Providers may handle information in other countries, including the
        United States. Applicable law may require safeguards such as an adequacy
        decision or standard contractual clauses. You can ask us about the
        safeguards for your information.
      </p>
      <h2>How long information is kept</h2>
      <p>
        We use your browser preference for up to 180 days. We retain enquiry and
        booking records as needed for scheduling, follow-up and any resulting
        project. Legal recordkeeping requirements or disputes may require longer
        retention. Hosting and scheduling providers apply their own retention
        rules to records they control.
      </p>
      <h2>Children’s privacy</h2>
      <p>
        Our services are intended for adult business contacts. If you believe a
        child under 18 has sent us personal information, please contact us so we
        can review and address it.
      </p>
      <h2>Your choices and rights</h2>
      <p>
        Depending on where you live, you may be able to access, correct, delete
        or receive a copy of your information, restrict or object to processing,
        or complain to your local data protection authority. You can withdraw
        calendar permission at any time in the footer. Withdrawal affects future
        use and leaves previous lawful processing unchanged.
      </p>
      <p>
        Where applicable under India’s Digital Personal Data Protection Act,
        2023, you can also ask for a summary of processing and sharing, seek
        grievance redressal and nominate someone to exercise your rights in the
        event of death or incapacity.
      </p>
      <h2>Privacy requests and grievances</h2>
      <p>
        Contact Thryve below to request help or raise a grievance. Tell us which
        right you want to exercise and how to identify the relevant booking or
        enquiry. We may ask for limited details to confirm your identity. If our
        grievance process does not resolve your concern, you can approach the
        Data Protection Board of India where that remedy is available.
      </p>
      <Contact />
    </>
  );
}

function Cookies({ consent }) {
  return (
    <>
      <p>
        You can browse Thryve and book through a direct link with optional
        cookies turned off. The only optional service we embed is Calendly.
      </p>
      {consent.settings && (
        <div className="policy-preference">
          <div>
            Embedded Calendly
            <small>
              {consent.choice === "accepted"
                ? "Allowed"
                : consent.choice === "rejected"
                  ? "Blocked"
                  : "Off by default"}
              {!consent.persistent && " for this visit"}
            </small>
          </div>
          <button className="pill" type="button" onClick={consent.settings}>
            Cookie settings
          </button>
        </div>
      )}
      <h2>Essential storage</h2>
      <p>
        Cookies are small pieces of information a browser can send back to a
        website. Local storage lets a site remember information in that browser.
        Our hosting providers may use necessary cookies to secure the site and
        manage access. The optional calendar choice does not control those
        safeguards.
      </p>
      <p>
        When you choose, Thryve saves your decision and the date in local
        storage under <code>thryve.consent.v1</code>. We use it to remember
        either answer for 180 days, then ask again. The expired entry is removed
        the next time the site checks it. If storage is unavailable, your choice
        may last only until you leave the page.
      </p>
      <h2>Optional scheduling</h2>
      <p>
        Choosing “I accept” allows us to load Calendly when you open the booking
        window. Choosing “Allow &amp; load here” in that window saves the same
        permission and loads the scheduler immediately. Calendly receives
        connection details and may store cookies for scheduling, security and
        preferences. Its own controls may offer further choices. See{" "}
        <CalendlyNotice /> for details.
      </p>
      <p>
        Choosing “I reject” keeps the embedded calendar off. Closing the banner
        leaves the current setting unchanged. If you follow a direct link to
        Calendly, you leave Thryve and Calendly’s own policies apply.
      </p>
      <h2>Change your choice</h2>
      <p>
        Open Cookie settings in any footer and choose again. Rejecting stops
        future embeds. To delete cookies already set by Calendly, use your
        browser’s site data controls for calendly.com. Clearing this site’s
        storage also resets your choice. Each browser and device has its own
        setting.
      </p>
      <p>
        Read our <a href="/privacy/">privacy policy</a> for details about
        booking information and your rights. Contact us if you need help with
        your settings.
      </p>
      <Contact />
    </>
  );
}

function Terms() {
  return (
    <>
      <p>
        Thryve, a sole proprietorship based in India, operates this site. These
        terms cover the website, its interactive examples and links to book a
        meeting.
      </p>
      <h2>Exploring our work</h2>
      <p>
        The campaign, artwork, project brief and performance scenarios
        illustrate how we work. They do not establish a client relationship or
        guarantee sales, revenue or any particular campaign outcome.
      </p>
      <h2>Calls and projects</h2>
      <p>
        Booking an introductory call does not commit you to buying services. Any
        agreed proposal or service contract sets out the project scope, fees,
        deliverables, usage rights and timelines. See{" "}
        <a href="/cancellations/">cancellations and refunds</a> for how to
        request changes.
      </p>
      <h2>Creative rights</h2>
      <p>
        Our branding, copy, designs and third-party materials belong to their
        respective rights holders. Please obtain permission before republishing,
        distributing or commercially reusing protected work, except where the
        law permits use without permission.
      </p>
      <h2>Responsible use</h2>
      <p>
        Use accurate contact details and share only material you are authorized
        to provide. Do not impersonate others, send spam, disrupt the site,
        bypass access controls or interfere with someone else’s bookings.
      </p>
      <h2>Availability and other services</h2>
      <p>
        Page content and availability may change. Check current details with us
        before making business decisions. Calendly operates the scheduling
        service under its own terms. Our <a href="/privacy/">privacy policy</a>{" "}
        describes how booking information is handled.
      </p>
      <h2>Your legal rights</h2>
      <p>
        These terms preserve all rights and remedies that applicable law
        protects, including mandatory consumer rights. Contact us if you have a
        concern about site content or its use.
      </p>
      <Contact />
    </>
  );
}

function Cancellations() {
  return (
    <>
      <p>
        Thryve uses this site to introduce our services and schedule a 30-minute
        conversation. This site has no checkout and collects no project
        payments.
      </p>
      <h2>Change or cancel a call</h2>
      <p>
        Open the Calendly confirmation email or calendar invitation for your
        meeting. Use the cancellation or rescheduling link, if available, and
        complete the steps shown. If the link is missing or no longer works,
        contact the organizer with the meeting date and time zone.
      </p>
      <h2>Change or end a project</h2>
      <p>
        Check your accepted proposal or project agreement for the notice period,
        work already completed, deposits and any committed third-party costs.
        Send your request in writing to the project contact named there.
        Cancelling a calendar invitation does not cancel a project.
      </p>
      <h2>Request a refund</h2>
      <p>
        Contact your Thryve project lead with your project name, invoice
        reference, the amount in question and a brief explanation. Please keep
        payment card and bank details out of your message. Eligibility, timing
        and the amount due depend on your agreement and applicable law.
      </p>
      <p>
        Any mandatory cancellation, cooling-off or refund rights you have under
        local law remain in effect.
      </p>
      <Contact />
    </>
  );
}

function Accessibility() {
  return (
    <>
      <p>
        We want visitors to be able to explore Thryve’s services, read our
        policies and arrange a conversation in a way that works for them.
      </p>
      <h2>Navigation and motion</h2>
      <p>
        Use Tab and Shift + Tab to move between controls. Press Enter to follow
        a link or Space to activate a button. To reduce animation and turn off
        the mouse trail, enable reduced motion in your device settings and
        reload the page.
      </p>
      <h2>Booking a meeting</h2>
      <p>
        The booking window has a close button and can be dismissed with Escape.
        If the embedded calendar is difficult to use, choose “Open Calendly” to
        use the scheduler on its own page. Third-party controls may behave
        differently from the rest of the site.
      </p>
      <h2>Report a barrier</h2>
      <p>
        If you cannot use Calendly, email or call us to arrange a meeting. To
        report a barrier, tell us which page or feature was difficult to use and
        what you were trying to do. Include your browser or assistive technology
        if helpful. You can request information in another format.
      </p>
      <Contact />
    </>
  );
}

const articles = {
  privacy: Privacy,
  cookies: Cookies,
  terms: Terms,
  cancellations: Cancellations,
  accessibility: Accessibility,
};

export function Policy({ slug, consent }) {
  const Article = articles[slug];
  useLayoutEffect(() => {
    document.title = policies[slug] + " — Thryve";
    const wake = pointerWake();
    const layer = pageWake();
    let frame;
    function render() {
      if (wake.update()) layer.draw(wake);
      if (wake.active) frame = requestAnimationFrame(render);
      else frame = null;
    }
    function move() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("touchmove", move, { passive: true });
    return () => {
      window.removeEventListener("touchmove", move);
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      wake.destroy();
      layer.destroy();
    };
  }, [slug]);
  return (
    <div className="legal-page">
      <div className="legal-bar">
        <a href="/" aria-label="Thryve home">
          <img src="/thryve.svg" alt="Thryve" />
        </a>
        <a href="/">← Back to home</a>
      </div>
      <main>
        <h1>{policies[slug]}</h1>
        <p className="legal-date">
          Last updated <time dateTime="2026-12-20">20 December 2026</time>
        </p>
        <div className="legal-layout">
          <div className="policy-index" role="navigation" aria-label="Policies">
            <LegalLinks current={slug} consent={consent} />
          </div>
          <article>
            <Article consent={consent} />
          </article>
        </div>
      </main>
      <footer>
        <a href="/" aria-label="Thryve home">
          <img src="/thryve-light.svg" alt="Thryve" />
        </a>
        <div>
          <LegalLinks current={slug} consent={consent} />
        </div>
      </footer>
    </div>
  );
}
