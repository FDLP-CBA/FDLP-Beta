const form = document.getElementById('installation-evidence-form')

if (form) {
  form.noValidate = true
  const fileInput = document.getElementById('installation-evidence')
  const formGroup = fileInput.closest('.govuk-form-group')
  const errorSummary = document.getElementById('upload-error-summary')
  const errorSummaryLink = document.getElementById('upload-error-link')
  const fieldError = document.getElementById('installation-evidence-error')
  const fieldErrorText = document.getElementById('installation-evidence-error-text')
  const selectedFilesList = document.getElementById('selected-evidence-files')
  const allowedExtensions = ['.jpg', '.jpeg', '.png', '.pdf']
  const allowedMimeTypes = ['image/jpeg', 'image/png', 'application/pdf']
  const submittedApplicationsStorageKey = 'installerEvidenceSubmittedApplications'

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

  const removeSelectedFile = (fileIndex) => {
    const currentFiles = Array.from(fileInput.files || [])
    const updatedFiles = new DataTransfer()

    currentFiles.forEach((file, index) => {
      if (index !== fileIndex) {
        updatedFiles.items.add(file)
      }
    })

    fileInput.files = updatedFiles.files
    clearError()
    renderSelectedFiles()
    fileInput.focus()
  }

  const renderSelectedFiles = () => {
    selectedFilesList.replaceChildren()
    const files = Array.from(fileInput.files || [])
    selectedFilesList.hidden = files.length === 0

    files.forEach((file, index) => {
      const row = document.createElement('li')
      row.className = 'installer-evidence-file'

      const fileName = document.createElement('span')
      fileName.className = 'installer-evidence-file__name'
      fileName.textContent = file.name

      const removeButton = document.createElement('button')
      removeButton.type = 'button'
      removeButton.className = 'govuk-button govuk-button--warning installer-evidence-remove'
      removeButton.dataset.module = 'govuk-button'
      removeButton.setAttribute('aria-label', `Remove ${file.name}`)
      removeButton.textContent = 'Remove'
      removeButton.addEventListener('click', () => removeSelectedFile(index))

      row.append(fileName, removeButton)
      selectedFilesList.append(row)
    })
  }

  fileInput.addEventListener('change', () => {
    clearError()
    renderSelectedFiles()
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    clearError()

    const files = Array.from(fileInput.files || [])
    if (files.length === 0) {
      showError('Select at least one installation evidence file to upload')
      return
    }

    const hasUnsupportedFile = files.some((file) => {
      const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase()
      const extensionIsAllowed = allowedExtensions.includes(extension)
      const mimeTypeIsAllowed = !file.type || allowedMimeTypes.includes(file.type)
      return !extensionIsAllowed || !mimeTypeIsAllowed
    })

    if (hasUnsupportedFile) {
      showError('Each file must be a JPEG, PNG or PDF. Remove any unsupported files before continuing.')
      return
    }

    const applicationReference = form.dataset.applicationReference
    if (applicationReference) {
      try {
        const savedReferences = JSON.parse(localStorage.getItem(submittedApplicationsStorageKey) || '[]')
        const submittedReferences = Array.isArray(savedReferences) ? savedReferences : []

        if (!submittedReferences.includes(applicationReference)) {
          submittedReferences.push(applicationReference)
        }

        localStorage.setItem(submittedApplicationsStorageKey, JSON.stringify(submittedReferences))
      } catch (error) {
        // The prototype can still show the confirmation page if storage is unavailable.
      }
    }

    window.location.assign(`/installer-portal/evidence-submitted?application=${encodeURIComponent(applicationReference || '')}`)
  })
}
