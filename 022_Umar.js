document.addEventListener("DOMContentLoaded", function () {

    let form = document.querySelector("#bookingForm");
    let fullName = document.querySelector("#fullName");
    let email = document.querySelector("#email");
    let phone = document.querySelector("#phone");
    let travelers = document.querySelector("#travelers");
    let destination = document.querySelector("#destination");
    let agree = document.querySelector("#agree");

    // regular expressions
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^@]+$/;
    let phonePattern = /^03[0-9]{9}$/;

    // show or clear error
    function setError(input, errorId, message) {
        document.querySelector("#" + errorId).textContent = message;
        if (message === "") {
            input.classList.remove("invalid");
            input.classList.add("valid");
        } else {
            input.classList.remove("valid");
            input.classList.add("invalid");
        }
    }

    // each function returns true if the field is OK
    function checkName() {
        if (fullName.value.trim() === "") {
            setError(fullName, "nameError", "Name is required");
            return false;
        }
        setError(fullName, "nameError", "");
        return true;
    }

    function checkEmail() {
        if (email.value.trim() === "") {
            setError(email, "emailError", "Email is required");
            return false;
        }
        if (!emailPattern.test(email.value)) {
            setError(email, "emailError", "Enter a valid email");
            return false;
        }
        setError(email, "emailError", "");
        return true;
    }

    function checkPhone() {
        if (phone.value.trim() === "") {
            setError(phone, "phoneError", "Phone is required");
            return false;
        }
        if (!phonePattern.test(phone.value)) {
            setError(phone, "phoneError", "Phone must be like 03001234567");
            return false;
        }
        setError(phone, "phoneError", "");
        return true;
    }

    function checkTravelers() {
        let num = Number(travelers.value);
        if (travelers.value === "") {
            setError(travelers, "travelersError", "Number is required");
            return false;
        }
        if (num < 1 || num > 10) {
            setError(travelers, "travelersError", "Must be between 1 and 10");
            return false;
        }
        setError(travelers, "travelersError", "");
        return true;
    }

    function checkDestination() {
        if (destination.value === "") {
            setError(destination, "destinationError", "Please select a destination");
            return false;
        }
        setError(destination, "destinationError", "");
        return true;
    }

    function checkTransport() {
        let chosen = document.querySelector("input[name='transport']:checked");
        if (chosen === null) {
            document.querySelector("#transportError").textContent = "Please select transport";
            return false;
        }
        document.querySelector("#transportError").textContent = "";
        return true;
    }

    function checkAgree() {
        if (!agree.checked) {
            document.querySelector("#agreeError").textContent = "You must agree to the terms";
            return false;
        }
        document.querySelector("#agreeError").textContent = "";
        return true;
    }

    // focus and blur events
    let textInputs = [fullName, email, phone, travelers];
    textInputs.forEach(function (input) {
        input.addEventListener("focus", function () {
            input.classList.add("focused");
        });
        input.addEventListener("blur", function () {
            input.classList.remove("focused");
        });
    });

    fullName.addEventListener("blur", checkName);
    email.addEventListener("blur", checkEmail);
    phone.addEventListener("blur", checkPhone);
    travelers.addEventListener("blur", checkTravelers);

    // change events
    destination.addEventListener("change", checkDestination);
    agree.addEventListener("change", checkAgree);

    // submit event
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        // all checks run so every error is shown
        let ok1 = checkName();
        let ok2 = checkEmail();
        let ok3 = checkPhone();
        let ok4 = checkTravelers();
        let ok5 = checkDestination();
        let ok6 = checkTransport();
        let ok7 = checkAgree();

        if (ok1 && ok2 && ok3 && ok4 && ok5 && ok6 && ok7) {
            alert("Form submitted successfully!");
        } else {
            alert("Please fix the errors in the form.");
        }
    });
});