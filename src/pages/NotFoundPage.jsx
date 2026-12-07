import { Link, useLocation } from 'react-router-dom';

export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <section className="not-found">
      <p className="not-found-code">404</p>
      <h1>Page not found</h1>
      <p className="muted">
        We couldn&apos;t find <strong>{pathname}</strong>. Check the address or
        start a new conversion.
      </p>
      <Link to="/" className="btn btn-primary">
        Back to Converter
      </Link>
    </section>
  );
}
