const form = document.getElementById('application-summary-form')

if (form){
    const confirmation = document.getElementById('confirm-details')
    const confirmationError = document.getElementById('confirmation-error')

    confirmation.addEventListener('change', () => {
        confirmationError.hidden= confirmation.checked
    })

    form.addEventListener('submit', event =>{
        event.preventDefault()

        const isBlank = !confirmation.checked
        confirmationError.hidden = !isBlank

        if (isBlank){
            confirmation.focus()
            return
        }

        window.location.href = '/application-portal/dashboard'
    })
}
