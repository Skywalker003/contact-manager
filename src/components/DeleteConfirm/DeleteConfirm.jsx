import './DeleteConfirm.css'

function DeleteConfirm({ contact, onConfirm, onClose }) {
  return (
    <div className="delete-confirm">
      <div className="delete-confirm__icon">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          <path d="M10 11v6M14 11v6" />
          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
        </svg>
      </div>

      <h2 className="delete-confirm__title">Delete Contact?</h2>
      <div className="delete-confirm__name">
        {contact.firstName} {contact.lastName}
      </div>
      <p className="delete-confirm__message">
        This action is permanent and cannot be undone.
      </p>

      <div className="delete-confirm__footer">
        <button className="btn btn--cancel" onClick={onClose}>Cancel</button>
        <button className="btn btn--danger" onClick={onConfirm}>Yes, Delete</button>
      </div>
    </div>
  )
}

export default DeleteConfirm
