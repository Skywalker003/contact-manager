import { useContacts } from './hooks/useContacts'
import Header from './components/Header/Header'
import SearchBar from './components/SearchBar/SearchBar'
import FilterTabs from './components/FilterTabs/FilterTabs'
import ContactTable from './components/ContactTable/ContactTable'
import Modal from './components/Modal/Modal'
import ContactDetail from './components/ContactDetail/ContactDetail'
import ContactForm from './components/ContactForm/ContactForm'
import DeleteConfirm from './components/DeleteConfirm/DeleteConfirm'
import './styles/App.css'

function App() {
  const {
    filteredContacts,
    counts,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    modalMode,
    selectedContact,
    openAdd,
    openEdit,
    openView,
    openDelete,
    closeModal,
    addContact,
    editContact,
    deleteContact,
  } = useContacts()

  function handleEditFromDetail() {
    openEdit(selectedContact)
  }

  function handleDeleteFromDetail() {
    openDelete(selectedContact)
  }

  return (
    <div className="app">
      <Header onAddContact={openAdd} />

      <main className="app__main">
        <div className="app__toolbar">
          <FilterTabs
            activeFilter={statusFilter}
            counts={counts}
            onFilterChange={setStatusFilter}
          />
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <div className="app__summary">
          {filteredContacts.length} contact{filteredContacts.length !== 1 ? 's' : ''} found
        </div>

        <ContactTable
          contacts={filteredContacts}
          searchQuery={searchQuery}
          statusFilter={statusFilter}
          onView={openView}
          onEdit={openEdit}
          onDelete={openDelete}
        />
      </main>

      {modalMode === 'view' && (
        <Modal onClose={closeModal}>
          <ContactDetail
            contact={selectedContact}
            onEdit={handleEditFromDetail}
            onDelete={handleDeleteFromDetail}
            onClose={closeModal}
          />
        </Modal>
      )}

      {(modalMode === 'add' || modalMode === 'edit') && (
        <Modal onClose={closeModal}>
          <ContactForm
            contact={modalMode === 'edit' ? selectedContact : null}
            onSubmit={modalMode === 'edit' ? editContact : addContact}
            onClose={closeModal}
          />
        </Modal>
      )}

      {modalMode === 'delete' && (
        <Modal onClose={closeModal}>
          <DeleteConfirm
            contact={selectedContact}
            onConfirm={deleteContact}
            onClose={closeModal}
          />
        </Modal>
      )}

      {/* FAB — visible only on mobile via CSS */}
      <button className="fab" onClick={openAdd} aria-label="Add new contact">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>
  )
}

export default App
