"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="page empty">
      <h1 className="page-title">This page couldn’t load</h1>
      <p>We couldn’t reach the store just now. Please try again in a moment.</p>
      <div className="empty-actions">
        <button type="button" className="btn btn-dark" onClick={reset}>Try again</button>
        <Link href="/" className="btn">Return home</Link>
      </div>
    </div>
  );
}
