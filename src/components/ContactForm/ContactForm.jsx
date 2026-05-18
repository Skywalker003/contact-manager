import { useState } from 'react'
import { validateContact } from '../../utils/validation'
import './ContactForm.css'

const EMPTY_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  status: 'Active',
}

function ContactForm({ contact, onSubmit, onClose }) {
  const [formData, setFormData] = useState(contact ? { ...contact } : EMPTY_FORM)
  const [errors, setErrors] = useState({})

  const isEdit = Boolean(contact)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const { errors: newErrors, isValid } = validateContact(formData)
    if (!isValid) {
      setErrors(newErrors)
      return
    }
    onSubmit(formData)
  }

  return (
    <div className="contact-form">
      <div className="contact-form__header">
        <h2 className="contact-form__title">
          {isEdit ? 'Edit Contact' : 'Add New Contact'}
        </h2>
        <button className="contact-form__close" onClick={onClose}>✕</button>
      </div>

      <form className="contact-form__body" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">First Name</label>
            <input
              className={`form-input ${errors.firstName ? 'form-input--error' : ''}`}
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="e.g. Aarav"
            />
            {errors.firstName && <p className="form-error">{errors.firstName}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">Last Name</label>
            <input
              className={`form-input ${errors.lastName ? 'form-input--error' : ''}`}
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="e.g. Sharma"
            />
            {errors.lastName && <p className="form-error">{errors.lastName}</p>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            className={`form-input ${errors.email ? 'form-input--error' : ''}`}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. aarav@company.com"
          />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input
            className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. 9876543210"
            maxLength={10}
          />
          {errors.phone && <p className="form-error">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Company Name</label>
          <input
            className={`form-input ${errors.company ? 'form-input--error' : ''}`}
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g. Infosys"
          />
          {errors.company && <p className="form-error">{errors.company}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Status</label>
          <select
            className="form-input form-select"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="contact-form__footer">
          <button type="button" className="btn btn--cancel" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn--submit">
            {isEdit ? 'Save Changes' : 'Add Contact'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ContactForm
