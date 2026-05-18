import ContactRow from './ContactRow'
import ContactCard from './ContactCard'
import EmptyState from '../EmptyState/EmptyState'
import './ContactTable.css'

const COLUMNS = ['Name', 'Email', 'Phone', 'Company', 'Status', 'Actions']

function ContactTable({ contacts, searchQuery, statusFilter, onView, onEdit, onDelete }) {
  const empty = <EmptyState searchQuery={searchQuery} statusFilter={statusFilter} />

  return (
    <>
      {/* Desktop table — hidden on mobile via CSS */}
      <div className="table-wrapper">
        <table className="contact-table">
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {contacts.length > 0 ? (
              contacts.map((contact) => (
                <ContactRow
                  key={contact.id}
                  contact={contact}
                  onView={onView}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <tr>
                <td colSpan={COLUMNS.length}>{empty}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile cards — hidden on desktop via CSS */}
      <div className="contacts-cards">
        {contacts.length > 0 ? (
          contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        ) : (
          empty
        )}
      </div>
    </>
  )
}

export default ContactTable
