document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("clientName");
    const emailInput = document.getElementById("clientEmail");
    const serviceSelect = document.getElementById("serviceType");
    const inquirySelect = document.getElementById("inquiryType");
    const detailsInput = document.getElementById("additionalDetails");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const serviceError = document.getElementById("serviceError");
    const inquiryError = document.getElementById("inquiryError");
    const detailsError = document.getElementById("detailsError");
    const formSuccess = document.getElementById("formSuccess");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let isValid = true;
        formSuccess.textContent = "";

        // 1. Name validation
        const nameValue = nameInput.value.trim();
        const namePattern = /^[A-Za-z\s'-]{2,}$/;
        if (nameValue === "") {
            showError(nameInput, nameError, "Please enter your name.");
            isValid = false;
        } else if (!namePattern.test(nameValue)) {
            showError(nameInput, nameError, "Name must be at least 2 letters and contain no numbers.");
            isValid = false;
        } else {
            clearError(nameInput, nameError);
        }

        // 2. Email validation
        const emailValue = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailValue === "") {
            showError(emailInput, emailError, "Please enter your email address.");
            isValid = false;
        } else if (!emailPattern.test(emailValue)) {
            showError(emailInput, emailError, "Please enter a valid email address (e.g., name@domain.com).");
            isValid = false;
        } else {
            clearError(emailInput, emailError);
        }

        // 3. Service dropdown validation
        if (serviceSelect.value === "") {
            showError(serviceSelect, serviceError, "Please select a service.");
            isValid = false;
        } else {
            clearError(serviceSelect, serviceError);
        }

        // 4. Inquiry type dropdown validation
        if (inquirySelect.value === "") {
            showError(inquirySelect, inquiryError, "Please select an inquiry type.");
            isValid = false;
        } else {
            clearError(inquirySelect, inquiryError);
        }

        // 5. Additional details validation
        const detailsValue = detailsInput.value.trim();
        if (detailsValue.length < 10) {
            showError(detailsInput, detailsError, "Please provide at least 10 characters of detail.");
            isValid = false;
        } else {
            clearError(detailsInput, detailsError);
        }

        if (isValid) {
            formSuccess.textContent = `Thank you, ${nameValue}! Your ${inquirySelect.value} inquiry for ${serviceSelect.value} has been received.`;
            form.reset();
        }
    });

    function showError(inputElement, errorElement, message) {
        errorElement.textContent = message;
        inputElement.classList.add("input-error");
        inputElement.setAttribute("aria-invalid", "true");
    }

    function clearError(inputElement, errorElement) {
        errorElement.textContent = "";
        inputElement.classList.remove("input-error");
        inputElement.removeAttribute("aria-invalid");
    }
});


