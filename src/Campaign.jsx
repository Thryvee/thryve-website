import { BriefDemo, Scenes } from "./Scenes";

const steps = [
  [
    "Study the collection",
    "We match best sellers and new arrivals to the shoppers most likely to buy them.",
  ],
  [
    "Test the creative",
    "We try different cuts, headlines and styling, then compare the cost of a first order.",
  ],
  [
    "Follow the customer",
    "We carry the look from the ad to the product page and follow up by email.",
  ],
  [
    "Scale what works",
    "We increase spend on profitable ads while checking stock and margins.",
  ],
];
const looks = ["Ink", "Linen", "Iris", "Poppy"];
const shots = [3, 6, 1, 4, 7, 2, 5, 8, 9];
function Photo({ id }) {
  return <img src={"/" + id + ".webp"} alt="" draggable="false" />;
}

function Storyboard() {
  return (
    <div className="studio" aria-hidden="true">
      <div className="editor">
        <div className="toolbar">
          <strong>
            <img src="/thryve.svg" alt="THRYVE" />
          </strong>
          <span>⌄　　 Autumn collection</span>
          <span className="ratios">
            <b>Feed</b>　 Story　 Reel　　 4:5　 9:16　 <b>2:3</b>
          </span>
          <span>
            ↶　　 ↷　　 ⌘　　 <b>●　Preview</b>
          </span>
        </div>
        <div className="library">
          <div className="tabs">
            <b>Looks</b>　 Media　 Folders
          </div>
          <strong>
            Collection　<small>09</small>
          </strong>
          <div className="search">⌕　 Find a look</div>
          <div className="filters">All　　 Launch　　 Studio　　 Detail</div>
          <small>CAMPAIGN ASSETS</small>
          <div className="thumbs">
            {[
              "Outerwear",
              "Studio",
              "Editorial",
              "Details",
              "Launch",
              "Lookbook",
            ].map((title, i) => (
              <div key={title}>
                <div>
                  {[0, 1, 2, 3].map((j) => (
                    <Photo key={j} id={shots[(i * 2 + j + 2) % 9]} />
                  ))}
                </div>
                {title}
              </div>
            ))}
          </div>
        </div>
        <div className="settings">
          <strong>New season</strong>
          <p>●　Autumn collection</p>
          {["PLACEMENT", "LAYOUT", "DELIVERY"].map((title, i) => (
            <div key={title}>
              <small>{title}　　　　　　　　 ⌃</small>
              {[
                [
                  ["Channel", "Social"],
                  ["Format", "Portrait"],
                  ["Length", "12 s"],
                ],
                [
                  ["Scale", "100%"],
                  ["Spacing", "6%"],
                  ["Alignment", "Center"],
                  ["Background", "Auto"],
                ],
                [
                  ["Audience", "New"],
                  ["Quality", "High"],
                ],
              ][i].map(([key, val]) => (
                <p key={key}>
                  {key}
                  <b>{val}</b>
                </p>
              ))}
            </div>
          ))}
        </div>
        <div className="timeline">
          <div>
            Ⅰ◁　　 ‹　　 <b>▶</b>　　 ›　　　 00:00　 /　 12.00　　　　　　
            ✂　　 ◫　　 + Look
          </div>
          <div className="times">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i}>{i + 1}s</span>
            ))}
          </div>
          <div className="strips">
            {["Collection", "Motion", "Gallery"].map((s, i) => (
              <div key={s}>
                {Array.from(
                  { length: 12 },
                  (_, j) => shots[(i * 3 + j) % 9],
                ).map((n, j) => (
                  <Photo key={j} id={n} />
                ))}
                <span>{s}</span>
              </div>
            ))}
          </div>
          <i />
        </div>
        <div className="artwork">
          {looks.slice(1).map((c, i) => (
            <div className={"wash tone" + (i + 1)} key={c} />
          ))}
          <div className="slides">
            {shots.map((id) => (
              <Photo key={id} id={id} />
            ))}
          </div>
          <div className="bloom">
            {[1, 2, 3, 4, 8, 9].map((id) => (
              <Photo key={id} id={id} />
            ))}
          </div>
          <div className="season">New season</div>
          <div className="film">
            {[
              [2, 5, 6],
              [1, 3, 7],
              [4, 8, 9],
            ].map((col, i) => (
              <div key={i}>
                {[...col, ...col, ...col].map((id, j) => (
                  <Photo key={j} id={id} />
                ))}
              </div>
            ))}
            <canvas />
          </div>
          <canvas className="reel" />
        </div>
        <div className="notice" />
        <div className="badge">
          ↖ <img src="/thryve-light.svg" alt="THRYVE" />
        </div>
      </div>
      <canvas className="journey-screen" />
    </div>
  );
}

export default function Campaign({ services, open }) {
  return (
    <div className="campaign">
      <Storyboard />
      <div className="guide">
        <div className="ruler" aria-hidden="true">
          <i />
        </div>
        <div className="guide-window">
          <div className="guide-track">
            {steps.map(([title, desc], i) => (
              <article key={title}>
                <small>0{i + 1}</small>
                <h3>{title}</h3>
                <p>{desc}</p>
                {i === 2 && (
                  <div
                    className="swatches"
                    role="group"
                    aria-label="Campaign background"
                  >
                    {looks.map((c, j) => (
                      <button key={c} className={"tone" + j} aria-label={c} />
                    ))}
                    <i />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
      <h2 className="message">
        <span>→ One collection.</span>
        <span>Dozens of</span>
        <span>ways to</span>
        <span>bring it</span>
        <span>to the right</span>
        <span>(people)</span>
      </h2>
      <div className="effects">
        <h2>
          Creative
          <br />
          in motion
        </h2>
        <div className="tools">
          <div role="group" aria-label="Creative effect">
            {["Off", "Flare", "Prism", "Bend"].map((label) => (
              <button key={label}>{label}</button>
            ))}
          </div>
          <label>
            Amount{" "}
            <input
              type="range"
              aria-label="Amount"
              min="0"
              max="240"
              defaultValue="0"
            />
            <output />
          </label>
        </div>
      </div>
      <div className="offer">
        <h2>
          What we do
          <br />
          for fashion
          <br />→ brands
        </h2>
        <div className="tags">
          {services.map(([name], i) => (
            <button
              key={name}
              type="button"
              aria-label={"Show " + name.toLowerCase() + " example"}
            >
              <span>{["↗", "◒", "↻", "✳"][i]}</span>
              {name}
            </button>
          ))}
        </div>
        <div className="offer-copy">
          <p>We plan your launch and test paid ads for each collection.</p>
          <p>Then we use sales and repeat orders to shape the next drop.</p>
        </div>
        <BriefDemo open={open} />
        <div
          className="journey-steps"
          role="group"
          aria-label="Example campaign stages"
        >
          {services.map(([name]) => (
            <button key={name} type="button">
              {name}
            </button>
          ))}
          <span className="journey-summary" aria-live="polite" />
        </div>
      </div>
      <Scenes />
    </div>
  );
}
