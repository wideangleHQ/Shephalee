import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page empty">
      <h1 className="page-title">We couldn’t find that page</h1>
      <p>The piece or page may have moved, or is no longer available.</p>
      <div className="empty-actions">
        <Link href="/shop" className="btn btn-dark">Shop all pieces</Link>
        <Link href="/" className="btn">Return home</Link>
      </div>
    </div>
  );
}
