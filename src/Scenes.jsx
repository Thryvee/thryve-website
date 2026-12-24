import { useState } from "react";

const script = [
  [
    "Lead with the leather coat.",
    "Acquisition",
    "Paid social · Launch ad",
    "US$6,000 brings 1,200 shoppers to the store.",
    3,
  ],
  [
    "Help them pick a size.",
    "Conversion",
    "Product page · Fit guide",
    "12 of those visits turn into orders.",
    3,
  ],
  [
    "Bring coat buyers back.",
    "Retention",
    "Follow-up email",
    "A styling email leads to a second order.",
    4,
  ],
  [
    "Scale the winning ad.",
    "Scaling",
    "Budget · Cost per order",
    "Twice the orders at the same US$500 each.",
    3,
  ],
];
export function BriefDemo({ open }) {
  return (
    <div className="brief-card">
      <div className="brief-head">
        <strong>
          <img src="/thryve.svg" alt="THRYVE" />
        </strong>
        <span className="discipline" />
        <span>Sample brief</span>
      </div>
      <div className="conversation" aria-label="Example campaign brief">
        <div className="lines" />
        {script.map(([prompt, category, detail, reply, id]) => (
          <div className="turn" key={category}>
            <div className="prompt">{prompt}</div>
            <div className="reply">
              <div className="sample">
                <img src={"/" + id + ".webp"} alt="" />
                <div>
                  {category}
                  <br />
                  {detail}
                </div>
              </div>
              <p>{reply}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={open}
        aria-haspopup="dialog"
        aria-label="Start a project"
      >
        <span>Start a project</span>
        <b>↗</b>
      </button>
    </div>
  );
}

function Heading({ first, second }) {
  return (
    <h2 aria-label={first + " " + second}>
      {[first, "→ " + second].map((line) => (
        <span key={line} aria-hidden="true">
          {[...line].map((l, i) => (
            <i key={i}>{l}</i>
          ))}
        </span>
      ))}
    </h2>
  );
}
function Choice({ title, options, index, onChange, name }) {
  return (
    <div role="group" aria-label={title} className={"switcher " + name}>
      <i aria-hidden="true" />
      {options.map((v, i) => (
        <button
          key={v}
          onClick={onChange ? () => onChange(i) : undefined}
          aria-pressed={index === i}
        >
          {v}
        </button>
      ))}
    </div>
  );
}
export function Scenes() {
  return (
    <>
      <canvas className="warp" aria-hidden="true" />
      <div className="screens">
        <div className="handsets" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div className="dummy" key={i}>
              <img src="/1.webp" alt="" />
              <div>
                <img src="/3.webp" alt="" />
                <img src="/4.webp" alt="" />
              </div>
            </div>
          ))}
        </div>
        <Heading first="On every" second="screen" />
        <div className="screen-copy">
          <p>
            A shopper spots your coat in a Reel and checks the fit on your site.
          </p>
          <p>
            When their size comes back, a restock email takes them straight to
            it.
          </p>
        </div>
      </div>
      <div className="formats">
        <div className="format-copy">
          <Heading first="One shoot." second="Every format" />
          <Choice
            title="Aspect ratio"
            name="ratio"
            options={["3:4", "4:5", "9:16", "1:1", "4:3", "16:9"]}
          />
          <div className="quality">
            <Choice
              title="Resolution"
              name="resolution"
              options={["720p", "1080p", "2K", "4K"]}
            />
            <Choice
              title="Frames per second"
              name="fps"
              options={["24", "25", "30", "60"]}
            />
            <span>MP4 or WebM</span>
          </div>
          <div className="format-notes">
            <p>
              We cut your collection for Stories, in-feed ads and product pages.
            </p>
            <p>Each crop keeps the fit, fabric and movement in view.</p>
          </div>
        </div>
        <div className="proof" aria-hidden="true">
          <div className="bounds" />
          <div className="crop">
            <canvas />
          </div>
        </div>
      </div>
    </>
  );
}
const offers = [
  [
    [
      "Acquisition",
      "Launch the drop",
      "Reach new shoppers",
      ["Collection launch plan", "Paid social creative", "Audience tests"],
    ],
    [
      "Conversion",
      "Sell the look",
      "Help shoppers choose",
      ["Product page review", "Fit and styling content", "Checkout tests"],
    ],
    [
      "Retention",
      "Bring them back",
      "Reach past customers",
      ["Early access emails", "Restock alerts", "Post-purchase journeys"],
    ],
  ],
  [
    [
      "Acquisition",
      "Keep testing",
      "Find new audiences",
      [
        "Creative testing calendar",
        "Paid social management",
        "First order cost tracking",
      ],
    ],
    [
      "Retention",
      "Build loyalty",
      "Grow repeat orders",
      ["Customer segments", "Email and SMS campaigns", "Repeat order tracking"],
    ],
    [
      "Scaling",
      "Grow profitably",
      "Invest in what sells",
      [
        "Stock and margin reviews",
        "Campaign budget planning",
        "Sales by collection",
      ],
    ],
  ],
];
export function Approach({ open }) {
  const [mode, setMode] = useState(0);
  return (
    <section id="approach">
      <h2>
        What does your
        <br />
        collection need
        <br />
        next?
      </h2>
      <p>
        Choose a single launch or ongoing support.
        <br />
        Let’s talk about your next goal.
      </p>
      <Choice
        name="engagement"
        title="Project type"
        options={["One drop", "Ongoing"]}
        index={mode}
        onChange={setMode}
      />
      <div className="options">
        {offers[mode].map(([name, title, subtitle, features], i) => (
          <article key={i}>
            <small>{name}</small>
            <h3>{title}</h3>
            <div className="number" aria-hidden="true">
              0{i + 1}
            </div>
            <p>{subtitle}</p>
            <ul>
              {features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <button className="pill" onClick={open} aria-haspopup="dialog">
              Book a call　→
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
