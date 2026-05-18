const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRegex = /^[6-9]\d{9}$/

export function validateContact(formData) {
  const errors = {}

  if (!formData.firstName || formData.firstName.trim().length < 2) {
    errors.firstName = 'First name must be at least 2 characters.'
  }

  if (!formData.lastName || formData.lastName.trim().length < 2) {
    errors.lastName = 'Last name must be at least 2 characters.'
  }

  if (!formData.email || !emailRegex.test(formData.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!formData.phone || !phoneRegex.test(formData.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.'
  }

  if (!formData.company || formData.company.trim().length < 2) {
    errors.company = 'Company name is required.'
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  }
}
