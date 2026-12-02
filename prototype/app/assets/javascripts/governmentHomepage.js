const storageKey = 'governmentApplicationUpdates'

let applicationUpdates = {}
try {
  const savedUpdates = JSON.parse(localStorage.getItem(storageKey) || '{}')
  if (savedUpdates && typeof savedUpdates === 'object' && !Array.isArray(savedUpdates)) {
    applicationUpdates = savedUpdates
  }
} catch (error) {
  // Keep the sample homepage statuses if browser storage is unavailable or invalid.
}

document.querySelectorAll('[data-government-application-row]').forEach((row) => {
  const update = applicationUpdates[row.dataset.applicationReference]
  if (!update) return

  const status = row.querySelector('[data-government-application-status]')
  const action = row.querySelector('[data-government-application-action]')

  if (status && update.status) {
    status.textContent = update.status
    status.classList.remove('govuk-tag--grey', 'govuk-tag--blue', 'govuk-tag--green', 'govuk-tag--orange', 'govuk-tag--yellow')
    status.classList.add(update.statusClass || 'govuk-tag--blue')
  }

  if (action) {
    const noActionText = document.createElement('span')
    noActionText.className = 'govuk-visually-hidden'
    noActionText.textContent = 'No action available'

    const dash = document.createElement('span')
    dash.setAttribute('aria-hidden', 'true')
    dash.textContent = '—'

    action.replaceChildren(noActionText, dash)
  }
})
