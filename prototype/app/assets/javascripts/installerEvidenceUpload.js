const form = document.getElementById('installation-evidence-form')

if (form) {
  form.noValidate = true
  const fileInput = document.getElementById('installation-evidence')
  const formGroup = fileInput.closest('.govuk-form-group')
  const errorSummary = document.getElementById('upload-error-summary')
  const errorSummaryLink = document.getElementById('upload-error-link')
  const fieldError = document.getElementById('installation-evidence-error')
  const fieldErrorText = document.getElementById('installation-evidence-error-text')
  const selectedFileRow = document.getElementById('selected-evidence-file')
  const selectedFileName = document.getElementById('selected-evidence-file-name')
  const removeFileButton = document.getElementById('remove-evidence-file')
  const allowedExtensions = ['.jpg', '.jpeg', '.png', '.pdf']
  const allowedMimeTypes = ['image/jpeg', 'image/png', 'application/pdf']

  const clearError = () => {
    formGroup.classList.remove('govuk-form-group--error')
    fileInput.classList.remove('govuk-file-upload--error')
    fieldError.hidden = true
    errorSummary.hidden = true
  }

  const showError = (message) => {
    formGroup.classList.add('govuk-form-group--error')
    fileInput.classList.add('govuk-file-upload--error')
    fieldErrorText.textContent = message
    fieldError.hidden = false
    errorSummaryLink.textContent = message
    errorSummary.hidden = false
    errorSummary.focus()
  }

  const clearSelectedFile = () => {
    fileInput.value = ''
    selectedFileName.textContent = ''
    selectedFileRow.hidden = true
    removeFileButton.hidden = true
    removeFileButton.setAttribute('aria-label', 'Remove selected file')
  }

  fileInput.addEventListener('change', () => {
    clearError()

    const file = fileInput.files[0]
    if (file) {
      selectedFileName.textContent = file.name
      selectedFileRow.hidden = false
      removeFileButton.hidden = false
      removeFileButton.setAttribute('aria-label', `Remove ${file.name}`)
    } else {
      clearSelectedFile()
    }
  })

  removeFileButton.addEventListener('click', () => {
    clearSelectedFile()
    clearError()
    fileInput.focus()
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    clearError()

    const file = fileInput.files[0]
    if (!file) {
      showError('Select an installation evidence file to upload')
      return
    }

    const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase()
    const extensionIsAllowed = allowedExtensions.includes(extension)
    const mimeTypeIsAllowed = !file.type || allowedMimeTypes.includes(file.type)

    if (!extensionIsAllowed || !mimeTypeIsAllowed) {
      showError('The file must be a JPEG, PNG or PDF')
      clearSelectedFile()
      return
    }

    window.location.assign('/installer-portal/evidence-submitted?application=98393749FDL-PCBA')
  })
}
