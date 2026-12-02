(() => {
  const storageKey = 'governmentApplicationUpdates'

  const readUpdates = () => {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || '{}')
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {}
    } catch (error) {
      return {}
    }
  }

  const saveUpdate = (reference, update) => {
    const updates = readUpdates()
    updates[reference] = update
    try {
      localStorage.setItem(storageKey, JSON.stringify(updates))
    } catch (error) {
      // Keep the prototype flow moving if browser storage is unavailable.
    }
  }

  const progressButton = document.getElementById('progress-to-finance')
  if (progressButton) {
    progressButton.addEventListener('click', () => {
      const reference = progressButton.dataset.applicationReference
      saveUpdate(reference, {
        status: 'Awaiting Finance Approval',
        statusClass: 'govuk-tag--blue'
      })
      window.location.assign(`/government-portal/finance-approval-submitted?application=${encodeURIComponent(reference)}`)
    })
  }

  const evidenceRequestForm = document.getElementById('additional-evidence-request-form')
  if (evidenceRequestForm) {
    evidenceRequestForm.addEventListener('submit', (event) => {
      event.preventDefault()

      const reference = evidenceRequestForm.dataset.applicationReference
      const details = document.getElementById('additional-evidence-details').value.trim()
      if (!details) return

      saveUpdate(reference, {
        status: 'Awaiting Installer Evidence',
        statusClass: 'govuk-tag--blue'
      })
      window.location.assign('/government-portal/government-homepage')
    })
  }
})()
