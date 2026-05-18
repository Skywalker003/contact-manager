import StatusBadge from '../StatusBadge/StatusBadge'
import './ContactDetail.css'

function ContactDetail({ contact, onEdit, onDelete, onClose }) {
  return (
    <div className="contact-detail">
      <div className="contact-detail__header">
        <div className="contact-detail__avatar">
          {contact.firstName[0]}{contact.lastName[0]}
        </div>
        <div>
          <h2 className="contact-detail__name">
            {contact.firstName} {contact.lastName}
          </h2>
          <p className="contact-detail__company">{contact.company}</p>
        </div>
        <button className="contact-detail__close" onClick={onClose}>✕</button>
      </div>

      <div className="contact-detail__body">
        <div className="detail-row">
          <span className="detail-label">Email</span>
          <span className="detail-value">{contact.email}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Phone</span>
          <span className="detail-value">{contact.phone}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Company</span>
          <span className="detail-value">{contact.company}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Status</span>
          <span className="detail-value">
            <StatusBadge status={contact.status} />
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Created</span>
          <span className="detail-value">
            {new Date(contact.createdDate).toLocaleDateString('en-IN', {
              day: 'numeric', month: 'long', year: 'numeric',
            })}
          </span>
        </div>
      </div>

      <div className="contact-detail__footer">
        <button className="btn btn--outline" onClick={onDelete}>Delete</button>
        <button className="btn btn--primary" onClick={onEdit}>Edit Contact</button>
      </div>
    </div>
  )
}

export default ContactDetail
