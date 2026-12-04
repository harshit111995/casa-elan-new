import { Fragment, isValidElement } from 'react';

/* Splits a heading into words that rise out of a mask when the parent gets `.in`.
   parts: strings and elements (e.g. <em>purpose</em>), in order. */
export function SplitWords({ parts }) {
  let d = 0;
  const out = [];
  parts.forEach((part, pi) => {
    if (isValidElement(part)) {
      out.push(<span key={`e${pi}`} className="w" style={{ '--d': d++ }}>{part}</span>);
      return;
    }
    String(part).split(/(\s+)/).forEach((t, ti) => {
      if (!t) return;
      if (/^\s+$/.test(t)) out.push(<Fragment key={`s${pi}-${ti}`}> </Fragment>);
      else out.push(<span key={`w${pi}-${ti}`} className="w" style={{ '--d': d++ }}><span>{t}</span></span>);
    });
  });
  return <>{out}</>;
}

/* Splits a name into letters for the gold-light intro. */
export function SplitChars({ text }) {
  let i = 0;
  return (
    <>
      {[...text].map((c, k) =>
        c === ' '
          ? <span key={k} className="sp" />
          : <span key={k} className="ch" aria-hidden="true" style={{ '--i': i++ }}>{c}</span>
      )}
    </>
  );
}
