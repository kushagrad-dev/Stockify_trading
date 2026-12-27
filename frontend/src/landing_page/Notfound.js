import React, { useEffect, useRef } from "react";

export default function Notfound() {
  const heading = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page not found | Stockify";
    heading.current.focus();
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="container py-5 mt-5 text-center" aria-labelledby="missing-title">
      <p className="mt-5 text-secondary">Error 404</p>
      <h1 id="missing-title" ref={heading} tabIndex={-1}>
        Page not found
      </h1>
      <p>The link may be outdated. Check the address or return to the homepage.</p>
      <a className="btn btn-primary" href="/">Return to homepage</a>
    </main>
  );
}
