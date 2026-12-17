"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="load-error">
      <h1>This page couldn’t load its content</h1>
      <p>The portfolio API didn’t respond. Check that it’s running and that API_URL points to it, then try again.</p>
      <button className="pill solid" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
