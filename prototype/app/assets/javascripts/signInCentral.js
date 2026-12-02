const signedOutBanner = document.getElementById('signed-out-banner')
const hasSignedOutFlag = new URLSearchParams(window.location.search).get('signedOut') === 'true'

if (signedOutBanner && hasSignedOutFlag) {
  signedOutBanner.hidden = false
}
