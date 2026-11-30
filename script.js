document.getElementById("registrationForm").addEventListener("submit", function(event) {

    // Prevent the page from reloading
    event.preventDefault();

    // Get values from input fields
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();
    var course = document.getElementById("course").value;
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;

    var gender = document.querySelector('input[name="gender"]:checked');

    var successMessage = document.getElementById("successMessage");

    // Clear previous message
    successMessage.innerHTML = "";
    successMessage.style.color = "red";

    // Check mobile number
    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    // Check gender selection
    if (!gender) {
        alert("Please select your gender.");
        return;
    }

    // Check password length
    if (password.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    // Check password confirmation
    if (password !== confirmPassword) {
        alert("Password and Confirm Password do not match.");
        return;
    }

    // If all validations are successful
    successMessage.style.color = "green";

    successMessage.innerHTML =
        "Registration Successful! Welcome, " + name + ".";

    // Show submitted details in console
    console.log("Student Registration Details");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Mobile:", mobile);
    console.log("Course:", course);
    console.log("Gender:", gender.value);

});