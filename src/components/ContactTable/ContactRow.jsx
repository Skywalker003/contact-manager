import StatusBadge from '../StatusBadge/StatusBadge'

function ContactRow({ contact, onView, onEdit, onDelete }) {
  return (
    <tr className="contact-row">
      <td className="contact-row__name">
        <div className="contact-row__avatar">
          {contact.firstName[0]}{contact.lastName[0]}
        </div>
        <div>
          <div className="contact-row__fullname">
            {contact.firstName} {contact.lastName}
          </div>
        </div>
      </td>
      <td className="contact-row__email" title={contact.email}>{contact.email}</td>
      <td>{contact.phone}</td>
      <td className="contact-row__company" title={contact.company}>{contact.company}</td>
      <td><StatusBadge status={contact.status} /></td>
      <td>
        <div className="contact-row__actions">
          <button
            className="action-btn action-btn--view"
            onClick={() => onView(contact)}
            aria-label={`View ${contact.firstName} ${contact.lastName}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
          <button
            className="action-btn action-btn--edit"
            onClick={() => onEdit(contact)}
            aria-label={`Edit ${contact.firstName} ${contact.lastName}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button
            className="action-btn action-btn--delete"
            onClick={() => onDelete(contact)}
            aria-label={`Delete ${contact.firstName} ${contact.lastName}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  )
}

export default ContactRow
