import './Header.css'

function Header({ onAddContact }) {
  return (
    <header className="header">
      <div className="header__brand">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
        <span className="header__title">Contact Manager</span>
      </div>
      <button className="header__add-btn" onClick={onAddContact}>
        + Add Contact
      </button>
    </header>
  )
}

export default Header
