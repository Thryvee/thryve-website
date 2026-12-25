import { information } from './information';
import { specialties } from './services';
import { calendly } from './legal';
import { localSlug } from './locationData';

export default function Information({ slug }) {
  const page = information[slug];
  return <div className="legal-page">
    <nav className="legal-bar" aria-label="Main navigation"><a href="/" aria-label="Thryve home"><img src="/thryve.svg" alt="Thryve" /></a><a href="/contact/">Contact Thryve →</a></nav>
    <main><h1>{page.heading}</h1><div className="legal-layout">
      <nav className="policy-index" aria-label="Agency"><a href="/about/">About Thryve</a><a href="/contact/">Contact</a><a href={'/' + localSlug + '/'}>Delhi &amp; Noida</a>{Object.entries(specialties).map(([path, s]) => <a href={'/' + path + '/'} key={path}>{s.heading}</a>)}</nav>
      <article><p>{page.summary}</p>{page.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
        <div className="legal-contact"><strong>Thryve · Online fashion marketing</strong><a href={calendly}>Book a 30-minute introductory call →</a><a href="mailto:info@thhryve.com">info@thhryve.com</a><a href="tel:+918002261848">+91 80022 61848</a></div>
      </article>
    </div></main>
    <footer><a href="/">Thryve home</a><div><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div></footer>
  </div>;
}
