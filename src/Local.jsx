import { localPage } from './locationData';
import { specialties } from './services';
import { calendly } from './legal';

export default function Local() {
  return <div className="legal-page">
    <nav className="legal-bar" aria-label="Main navigation">
      <a href="/" aria-label="Thryve home"><img src="/thryve.svg" alt="Thryve" /></a>
      <a href="/#services">Explore services →</a>
    </nav>
    <main>
      <h1>{localPage.heading}</h1>
      <div className="legal-layout">
        <nav className="policy-index" aria-label="Fashion marketing services">
          {Object.entries(specialties).map(([slug, service]) => <a key={slug} href={'/' + slug + '/'}>{service.heading}</a>)}
        </nav>
        <article>
          <p>{localPage.summary}</p>
          <h2>Work with Thryve online</h2>
          <p>We work entirely online with fashion brands in Delhi and Noida. Calls and project collaboration happen remotely; we do not offer walk-in appointments. <a href="/about/">Learn about Thryve</a> or <a href="/contact/">contact us about your store</a>.</p>
          <h2>Plan the launch around your collection</h2>
          <p>Start with your release date, product range, stock by size and available campaign assets. We connect creative testing with the product page and follow-up messages, so each stage supports the same collection.</p>
          <h2>Find the right starting point</h2>
          <p>Launching a new label or drop? Explore <a href="/fashion-paid-social/">paid social and collection launches</a>. Already attracting visitors? Review <a href="/fashion-ecommerce-conversion/">product pages and ecommerce conversion</a>. Building repeat orders? Start with <a href="/fashion-email-sms-retention/">email and SMS retention</a>.</p>
          <h2>How do you decide when to scale campaigns?</h2>
          <p>We consider product margins, available stock, discounts, fulfilment costs and expected returns alongside advertising spend. Our <a href="/fashion-performance-marketing/">fashion performance marketing approach</a> explains how those inputs guide budget decisions.</p>
          <h2>What should I bring to an introductory call?</h2>
          <p>Share your store URL, where your customers are, your next launch date and the main challenge you want to solve. Existing campaign results and stock information help us discuss a useful scope. Deliverables, fees and timelines are agreed in your project proposal.</p>
          <h2>Discuss your fashion brand</h2>
          <p>For fashion marketing enquiries in Delhi and Noida, <a href={calendly}>book a 30-minute introductory call</a> or contact Thryve directly.</p>
          <address className="legal-contact"><strong>Thryve · Delhi &amp; Noida</strong><a href="mailto:info@thhryve.com">info@thhryve.com</a><a href="tel:+918002261848">+91 80022 61848</a></address>
        </article>
      </div>
    </main>
    <footer><a href="/">Thryve home</a><div><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div></footer>
  </div>;
}
