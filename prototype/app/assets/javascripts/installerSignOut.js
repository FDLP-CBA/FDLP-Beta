const signOutLink = document.getElementById('installer-sign-out')

if (signOutLink) {
  signOutLink.addEventListener('click', () => {
    localStorage.removeItem('demoEmail')
  })
}
