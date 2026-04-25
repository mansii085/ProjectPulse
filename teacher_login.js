document.getElementById('sign-in-btn').addEventListener('click', function () {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Check if email or password is missing
    if (!email || !password) {
        alert('Please fill in all fields.');
        return; // Prevent further execution if fields are empty
    }
    
    alert("Login succcessful");
    // Redirect to the teachers page
    window.location.href = 'teacher_page.html';
});