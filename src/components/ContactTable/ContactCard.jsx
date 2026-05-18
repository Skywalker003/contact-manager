import StatusBadge from '../StatusBadge/StatusBadge'

function ContactCard({ contact, onView, onEdit, onDelete }) {
  return (
    <div className="contact-card">
      <div className="contact-card__top">
        <div className="contact-card__avatar">
          {contact.firstName[0]}{contact.lastName[0]}
        </div>
        <div className="contact-card__info">
          <div className="contact-card__name">
            {contact.firstName} {contact.lastName}
          </div>
          <div className="contact-card__company">{contact.company}</div>
        </div>
        <StatusBadge status={contact.status} />
      </div>

      <div className="contact-card__details">
        <div className="contact-card__detail-row">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          <span className="contact-card__detail-text">{contact.email}</span>
        </div>
        <div className="contact-card__detail-row">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.61 5 2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.91a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 18.5z" />
          </svg>
          <span className="contact-card__detail-text">{contact.phone}</span>
        </div>
      </div>

      <div className="contact-card__actions">
        <button
          className="card-action-btn card-action-btn--view"
          onClick={() => onView(contact)}
          aria-label={`View ${contact.firstName} ${contact.lastName}`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          View
        </button>
        <button
          className="card-action-btn card-action-btn--edit"
          onClick={() => onEdit(contact)}
          aria-label={`Edit ${contact.firstName} ${contact.lastName}`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Edit
        </button>
        <button
          className="card-action-btn card-action-btn--delete"
          onClick={() => onDelete(contact)}
          aria-label={`Delete ${contact.firstName} ${contact.lastName}`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
          Delete
        </button>
      </div>
    </div>
  )
}

export default ContactCard
