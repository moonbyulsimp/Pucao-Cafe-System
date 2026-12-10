export const MAX_REFERENCE_LENGTH = 20

const NON_ALPHANUMERIC_PATTERN = /[^A-Za-z0-9]/g

export function sanitizeReferenceInput(rawValue = '') {
  const raw = String(rawValue)
  const hadInvalidChars = /[^A-Za-z0-9]/.test(raw)
  const upperAlphanumeric = raw.replace(NON_ALPHANUMERIC_PATTERN, '').toUpperCase()
  const wasTruncated = upperAlphanumeric.length > MAX_REFERENCE_LENGTH
  const value = upperAlphanumeric.slice(0, MAX_REFERENCE_LENGTH)

  let warning = ''
  if (hadInvalidChars) {
    warning = 'Only letters and numbers are allowed.'
  } else if (wasTruncated) {
    warning = 'Reference number must not exceed 20 characters.'
  }

  return { value, warning }
}

export function validateReferenceNumber(rawValue = '') {
  const value = String(rawValue)
  if (!value) {
    return 'Reference number is required.'
  }
  if (/[^A-Za-z0-9]/.test(value)) {
    return 'Only letters and numbers are allowed.'
  }
  if (value.length > MAX_REFERENCE_LENGTH) {
    return 'Reference number must not exceed 20 characters.'
  }
  return ''
}
