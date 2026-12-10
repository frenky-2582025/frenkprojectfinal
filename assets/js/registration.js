const form = document.getElementById("registration-form");

function showError(id, message) {
    const input = document.getElementById(id);
    const error = document.getElementById("error-" + id);

    if (message) {
        error.textContent = message;
        error.classList.remove("hidden");
        input.classList.remove("border-stone-300", "focus:ring-teal-600");
        input.classList.add("border-red-500", "bg-red-50", "focus:ring-red-500");
        return false;
    }

    error.textContent = "";
    error.classList.add("hidden");
    input.classList.remove("border-red-500", "bg-red-50", "focus:ring-red-500");
    input.classList.add("border-stone-300", "focus:ring-teal-600");
    return true;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();
    let isValid = true;

    const firstName = document.getElementById("first-name").value.trim();
    if (!firstName) {
        isValid = showError("first-name", "Nama pertama is required.") && isValid;
    } else if (firstName.length > 40) {
        isValid = showError("first-name", "Nama pertama cannot exceed 40 characters.") && isValid;
    } else {
        showError("first-name", "");
    }

    const lastName = document.getElementById("last-name").value.trim();
    if (!lastName) {
        isValid = showError("last-name", "Nama belakang is required.") && isValid;
    } else if (lastName.length > 40) {
        isValid = showError("last-name", "Nama belakang cannot exceed 40 characters.") && isValid;
    } else {
        showError("last-name", "");
    }

    const nim = document.getElementById("nim").value.trim();
    if (!nim) {
        isValid = showError("nim", "NIM is required.") && isValid;
    } else if (!/^\d+$/.test(nim)) {
        isValid = showError("nim", "NIM must contain digits only.") && isValid;
    } else if (nim.length > 7) {
        isValid = showError("nim", "NIM cannot exceed 7 digits.") && isValid;
    } else {
        showError("nim", "");
    }

    const phone = document.getElementById("phone").value.trim();
    if (!phone) {
        isValid = showError("phone", "telepon is required.") && isValid;
    } else if (!/^\d+$/.test(phone)) {
        isValid = showError("phone", "telepon must contain digits only.") && isValid;
    } else if (phone.length > 15) {
        isValid = showError("phone", "telepon cannot exceed 15 digits.") && isValid;
    } else {
        showError("phone", "");
    }

    const email = document.getElementById("email").value.trim();
    const unaiEmailRegex = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@unai\.edu$/;
    if (!email) {
        isValid = showError("email", "Email address is required.") && isValid;
    } else if (!unaiEmailRegex.test(email)) {
        isValid = showError("email", "Email must use @unai.edu domain (only letters, numbers, and periods allowed before @).") && isValid;
    } else {
        showError("email", "");
    }

    const password = document.getElementById("password").value;
    const isPasswordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z0-9]{8,16}$/.test(password);
    if (!password) {
        isValid = showError("password", "Password is required.") && isValid;
    } else if (!isPasswordValid) {
        isValid = showError("password", "Password must be 8-16 characters with uppercase, lowercase, number, and no symbols/spaces.") && isValid;
    } else {
        showError("password", "");
    }

    if (isValid) {
        alert("Registration Successful");
        form.reset();
    }
});