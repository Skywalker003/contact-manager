import { useState, useMemo } from 'react'
import initialContacts from '../data/contacts'

export function useContacts() {
  const [contacts, setContacts] = useState(initialContacts)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [modalMode, setModalMode] = useState(null)
  const [selectedContact, setSelectedContact] = useState(null)

  const filteredContacts = useMemo(() => {
    const query = searchQuery.toLowerCase()
    return contacts.filter((c) => {
      const matchesSearch =
        `${c.firstName} ${c.lastName}`.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query)
      const matchesStatus =
        statusFilter === 'All' || c.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [contacts, searchQuery, statusFilter])

  const counts = useMemo(() => ({
    All: contacts.length,
    Active: contacts.filter((c) => c.status === 'Active').length,
    Inactive: contacts.filter((c) => c.status === 'Inactive').length,
  }), [contacts])

  function openAdd() {
    setSelectedContact(null)
    setModalMode('add')
  }

  function openEdit(contact) {
    setSelectedContact(contact)
    setModalMode('edit')
  }

  function openView(contact) {
    setSelectedContact(contact)
    setModalMode('view')
  }

  function openDelete(contact) {
    setSelectedContact(contact)
    setModalMode('delete')
  }

  function closeModal() {
    setModalMode(null)
    setSelectedContact(null)
  }

  function addContact(formData) {
    const newContact = {
      ...formData,
      id: Date.now(),
      createdDate: new Date().toISOString().split('T')[0],
    }
    setContacts((prev) => [newContact, ...prev])
    closeModal()
  }

  function editContact(formData) {
    setContacts((prev) =>
      prev.map((c) => (c.id === selectedContact.id ? { ...c, ...formData } : c))
    )
    closeModal()
  }

  function deleteContact() {
    setContacts((prev) => prev.filter((c) => c.id !== selectedContact.id))
    closeModal()
  }

  return {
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
  }
}
