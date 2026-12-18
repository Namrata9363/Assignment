

function validateRegistration(event) {

    event.preventDefault();

    const password = document.querySelector(
        'input[name="password"]'
    ).value;

    const confirmPassword = document.querySelector(
        'input[name="confirmPassword"]'
    ).value;


    // Check Password Matching
    if (password !== confirmPassword) {

        alert("Passwords do not match!");

        return false;

    }


    // Registration Success Message
    alert("Registration Successful!");

    event.target.reset();

    return false;

}
