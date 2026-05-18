import './EmptyState.css'

function EmptyState({ searchQuery, statusFilter }) {
  const isFiltered = searchQuery || statusFilter !== 'All'

  const message = searchQuery
    ? `No contacts found for "${searchQuery}"`
    : statusFilter !== 'All'
    ? `No ${statusFilter.toLowerCase()} contacts found.`
    : 'No contacts yet.'

  const hint = isFiltered
    ? 'Try adjusting your search or filter.'
    : 'Click "+ Add Contact" to get started.'

  return (
    <div className="empty-state">
      <div className="empty-state__icon">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1.5">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      </div>
      <p className="empty-state__message">{message}</p>
      <p className="empty-state__hint">{hint}</p>
    </div>
  )
}

export default EmptyState
