import { useLayoutEffect } from "react";
import { specialties } from "./services";
import { pageWake } from "./pageWake";
import { pointerWake } from "./wake";

export function ServicePage({ slug, open }) {
  const data = specialties[slug];
  useLayoutEffect(() => {
    const wake = pointerWake(),
      overlay = pageWake();
    let frame;
    const draw = () => {
      if (wake.update()) overlay.draw(wake);
      frame = wake.active ? requestAnimationFrame(draw) : null;
    };
    const move = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("touchmove", move, { passive: true });
    return () => {
      window.removeEventListener("touchmove", move);
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      overlay.destroy();
      wake.destroy();
    };
  }, []);
  return (
    <main className="feature-page" id="home">
      <div className="legal-bar">
        <a href="/">
          <img src="/thryve.svg" alt="Thryve home" />
        </a>
        <a href="/#services">← All services</a>
      </div>
      <div className="feature-body">
        <figure>
          <img
            width="720"
            height="1018"
            src={"/" + data.image + ".webp"}
            alt={data.alt}
          />
          <figcaption>Campaign concept　 /　 {data.name}</figcaption>
        </figure>
        <article>
          <h1>{data.heading}</h1>
          <p>{data.intro}</p>
          <button className="pill" aria-haspopup="dialog" onClick={open}>
            Book a 30-minute call →
          </button>
          {data.sections.map(([heading, body]) => (
            <div key={heading}>
              <h2>{heading}</h2>
              <p>{body}</p>
            </div>
          ))}
          <div>
            <h2>{data.question}</h2>
            <p>{data.answer}</p>
          </div>
          <a className="pill" href="/#approach">
            Compare project options →
          </a>
        </article>
      </div>
    </main>
  );
}

export function Missing() {
  return (
    <main className="missing">
      <a href="/">
        <img src="/thryve.svg" alt="Thryve home" />
      </a>
      <div className="missing-art" aria-hidden="true">
        4<img src="/mark.svg" alt="" />4
      </div>
      <h1>This look is missing.</h1>
      <p>We couldn’t find the page you were looking for.</p>
      <a href="/" className="pill">
        Back to Thryve →
      </a>
    </main>
  );
}
