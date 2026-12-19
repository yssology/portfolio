"use client";

import Link from "next/link";

/** Bar above the resume: switch between the portfolio and resume views, and save the resume as a PDF. */
export default function ResumeToolbar() {
  return (
    <div className="resume-toolbar">
      <nav className="view-switch" aria-label="View">
        <Link href="/">Portfolio</Link>
        <Link href="/resume" aria-current="page">
          Resume
        </Link>
      </nav>
      <button type="button" className="btn primary" onClick={() => window.print()}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
        </svg>
        Download PDF
      </button>
    </div>
  );
}
