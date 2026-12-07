import { Link } from 'react-router-dom';

export default function EmptyState({ title, text, linkTo, linkText }) {
  return (
    <div className="empty">
      {title && <p className="empty-title">{title}</p>}
      {text && <p className="muted">{text}</p>}
      {linkTo && (
        <Link to={linkTo} className="btn btn-primary">
          {linkText}
        </Link>
      )}
    </div>
  );
}
