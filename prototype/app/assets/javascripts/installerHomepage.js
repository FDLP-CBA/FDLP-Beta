const submittedApplicationsStorageKey = 'installerEvidenceSubmittedApplications'
const previousStorageKey = 'installerCompletedApplications'

let submittedApplicationReferences = []

for (const storageKey of [submittedApplicationsStorageKey, previousStorageKey]) {
  try {
    const savedReferences = JSON.parse(localStorage.getItem(storageKey) || '[]')
    if (Array.isArray(savedReferences)) {
      submittedApplicationReferences = submittedApplicationReferences.concat(savedReferences)
    }
  } catch (error) {
    // Ignore invalid stored data and leave the server-rendered statuses unchanged.
  }
}

const submittedApplicationSet = new Set(submittedApplicationReferences)

document.querySelectorAll('[data-installer-application-row]').forEach((row) => {
  if (!submittedApplicationSet.has(row.dataset.applicationReference)) {
    return
  }

  const status = row.querySelector('[data-application-status]')
  const nextStep = row.querySelector('[data-application-next-step]')

  if (status) {
    status.textContent = 'In progress'
    status.classList.remove('govuk-tag--grey', 'govuk-tag--blue', 'govuk-tag--orange', 'govuk-tag--yellow', 'govuk-tag--green')
    status.classList.add('govuk-tag--blue')
  }

  if (nextStep) {
    const visuallyHiddenText = document.createElement('span')
    visuallyHiddenText.className = 'govuk-visually-hidden'
    visuallyHiddenText.textContent = 'No action required'

    const dash = document.createElement('span')
    dash.setAttribute('aria-hidden', 'true')
    dash.textContent = '—'

    nextStep.replaceChildren(visuallyHiddenText, dash)
  }
})
