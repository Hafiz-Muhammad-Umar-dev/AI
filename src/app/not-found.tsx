import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page container container--narrow center">
      <h1 className="page__title">Page not found</h1>
      <p className="page__lede">The page you are looking for has moved or no longer exists.</p>
      <Link href="/" className="btn btn--dark">Back to Home</Link>
    </div>
  );
}
