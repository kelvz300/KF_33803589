function showError(fieldId, message) {
  document.getElementById(fieldId + "Error").textContent = message;
}

function clearError(fieldId) {
  document.getElementById(fieldId + "Error").textContent = "";
}

function validateName(name) {
  if (!name.trim()) return "Name is required.";
  if (name.length < 2) return "Name must be at least 2 characters.";
  return "";
}

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return "Email is required.";
  if (!regex.test(email)) return "Invalid email format.";
  return "";
}

function validateDOB(dob) {
  if (!dob) return "Date of birth is required.";
  const age = new Date().getFullYear() - new Date(dob).getFullYear();
  if (age < 18) return "You must be at least 18 years old.";
  return "";
}

function validateCountry(country) {
  return country ? "" : "Country is required.";
}

function validatePostalCode(postalCode, country) {
  if (country === "UK") {
    const regex = /^[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}$/i;
    if (!regex.test(postalCode)) return "Invalid UK postal code.";
  }
  return "";
}

function validateTerms(checked) {
  return checked ? "" : "You must accept the terms.";
}

function validateForm(event) {
  event.preventDefault(); // stop form submission

  let isValid = true;

  // Name
  const nameError = validateName(document.getElementById("fullName").value);
  if (nameError) { showError("fullName", nameError); isValid = false; } else clearError("fullName");

  // Email
  const emailError = validateEmail(document.getElementById("email").value);
  if (emailError) { showError("email", emailError); isValid = false; } else clearError("email");

  // DOB
  const dobError = validateDOB(document.getElementById("dob").value);
  if (dobError) { showError("dob", dobError); isValid = false; } else clearError("dob");

  // Country
  const countryError = validateCountry(document.getElementById("country").value);
  if (countryError) { showError("country", countryError); isValid = false; } else clearError("country");

  // Postal Code
  const postalError = validatePostalCode(
    document.getElementById("postalCode").value,
    document.getElementById("country").value
  );
  if (postalError) { showError("postalCode", postalError); isValid = false; } else clearError("postalCode");

  // Terms
  const termsError = validateTerms(document.getElementById("terms").checked);
  if (termsError) { showError("terms", termsError); isValid = false; } else clearError("terms");

  if (isValid) {
    alert("Form submitted successfully!");
  }
}

document.getElementById("registrationForm").addEventListener("submit", validateForm);
