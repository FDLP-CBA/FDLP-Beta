document.addEventListener('click', (event) => {
  const signOutLink = event.target.closest('#portal-sign-out')
  if (!signOutLink) return

  event.preventDefault()

  try {
    localStorage.removeItem('demoEmail')
  } catch (error) {
    // Continue to central sign-in even if browser storage is unavailable.
  }

  window.location.replace('/Sign-In/SignInCentral?signedOut=true')
})
