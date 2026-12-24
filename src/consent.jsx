import { useLayoutEffect, useRef, useState } from "react";

const key = "thryve.consent.v1";
const lifetime = 180 * 86400000;

function readChoice() {
  try {
    const value = JSON.parse(window.localStorage.getItem(key));
    if (value === null) return null;
    const age = Date.now() - value.saved;
    if (
      ["accepted", "rejected"].includes(value.choice) &&
      Number.isFinite(value.saved) &&
      age >= 0 &&
      age < lifetime
    )
      return value;
    window.localStorage.removeItem(key);
  } catch {
    // Private browsing and restricted frames can block persistent storage.
  }
  return null;
}

export function useConsent() {
  const [record, setRecord] = useState(null);
  const [visible, setVisible] = useState(false);
  const [persistent, setPersistent] = useState(true);
  const opener = useRef(null);
  const panel = useRef(null);

  useLayoutEffect(() => {
    function sync(event) {
      if (event.key !== null && event.key !== key) return;
      const next = readChoice();
      setPersistent(true);
      setRecord(next);
      setVisible(!next);
    }
    sync({key});
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useLayoutEffect(() => {
    if (!record) return;
    let timer;
    function expire() {
      const remaining = record.saved + lifetime - Date.now();
      if (remaining > 0) {
        timer = setTimeout(expire, Math.min(remaining, 2147483647));
      } else {
        const next = persistent ? readChoice() : null;
        setRecord(next);
        setVisible(!next);
      }
    }
    expire();
    return () => clearTimeout(timer);
  }, [record, persistent]);

  useLayoutEffect(() => {
    if (visible && opener.current)
      panel.current?.focus({ preventScroll: true });
  }, [visible]);

  function settings(event) {
    opener.current = event.currentTarget;
    setVisible(true);
    panel.current?.focus({ preventScroll: true });
  }
  function dismiss() {
    setVisible(false);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }
  function choose(choice) {
    const next = { choice, saved: Date.now() };
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
      setPersistent(true);
    } catch {
      try {
        window.localStorage.removeItem(key);
      } catch {
        /* Storage disabled */
      }
      setPersistent(false);
    }
    setRecord(next);
    dismiss();
  }
  return {
    choice: record?.choice,
    visible,
    persistent,
    panel,
    settings,
    dismiss,
    choose,
  };
}

export function ConsentBanner({ consent }) {
  const { visible, choice, panel, dismiss, choose, persistent } = consent;
  if (!visible) return null;
  return (
    <div
      className="cookie-panel"
      role="region"
      aria-labelledby="cookies-title"
      tabIndex={-1}
      ref={panel}
      data-lenis-prevent
      onKeyDown={(event) => {
        if (event.key === "Escape") dismiss();
      }}
    >
      <div className="cookie-heading">
        <img src="/mark.svg" width="29" height="29" alt="" />
        <h2 id="cookies-title">Cookie settings</h2>
        <button
          type="button"
          aria-label="Close cookie settings"
          onClick={dismiss}
        >
          ×
        </button>
      </div>
      {choice && (
        <p className="cookie-current">
          Calendly is {choice === "accepted" ? "allowed" : "blocked"}
          {!persistent && " for this visit"}.
        </p>
      )}
      <p>
        We use essential storage to remember your choice. If you accept,
        Calendly can load when you book a call and may set cookies. You can
        change your mind in the footer.
      </p>
      <div className="cookie-links">
        <a href="/cookies/">Cookie policy</a>
        <a href="/privacy/">Privacy policy</a>
      </div>
      <div className="cookie-actions">
        <button type="button" onClick={() => choose("accepted")}>
          I accept
        </button>
        <button type="button" onClick={() => choose("rejected")}>
          I reject
        </button>
      </div>
    </div>
  );
}
