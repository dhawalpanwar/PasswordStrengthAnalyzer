const password = document.getElementById("password");
const strength = document.getElementById("strength");
const suggestions = document.getElementById("suggestions");

password.addEventListener("input", () => {

    const value = password.value;

    let score = 0;
    let feedback = [];

    // Length
    if (value.length >= 8) {
        score++;
    } else {
        feedback.push("Use at least 8 characters");
    }

    // Uppercase
    if (/[A-Z]/.test(value)) {
        score++;
    } else {
        feedback.push("Add uppercase letter");
    }

    // Lowercase
    if (/[a-z]/.test(value)) {
        score++;
    } else {
        feedback.push("Add lowercase letter");
    }

    // Number
    if (/[0-9]/.test(value)) {
        score++;
    } else {
        feedback.push("Add number");
    }

    // Special Character
    if (/[!@#$%^&*]/.test(value)) {
        score++;
    } else {
        feedback.push("Add special character");
    }

    // Strength Result
    if (score <= 2) {
        strength.innerHTML = "Weak Password";
        strength.style.color = "red";
    }
    else if (score <= 4) {
        strength.innerHTML = "Medium Password";
        strength.style.color = "orange";
    }
    else {
        strength.innerHTML = "Strong Password";
        strength.style.color = "green";
    }

    suggestions.innerHTML = "";

    feedback.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        suggestions.appendChild(li);
    });

});
