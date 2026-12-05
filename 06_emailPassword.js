let form = document.querySelector("#myForm");

let email = document.querySelector("#email");
let password = document.querySelector("#password");

let emailError = document.querySelector("#emailError");
let passwordError = document.querySelector("#passwordError");

let result = document.querySelector("#result");

// Email Regex
let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Password Regex
let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Reset previous errors
    emailError.textContent = "";
    passwordError.textContent = "";
    result.textContent = "Sussec";

    let isValid = true;

    // EMAIL VALIDATION
    if(email.value.trim() === "") {

        emailError.textContent = "Email is required!";
        isValid = false;

    }
    else if(!emailRegex.test(email.value.trim())) {

        emailError.textContent = "Enter a valid email!";
        isValid = false;

    }

    // PASSWORD VALIDATION
    if(password.value === "") {

        passwordError.textContent = "Password is required!";
        isValid = false;

    }
    else if(!passwordRegex.test(password.value)) {

        passwordError.textContent =
        "Minimum 8 characters, uppercase, lowercase, number & special character required!";

        isValid = false;

    }

    // FINAL RESULT
    if(isValid) {

        result.textContent = "Registration Successful!";
        result.className = "success";

        console.log("Email:", email.value.trim());
        console.log("Password is valid!");

        // FINAL RESULT
        if (isValid) {

            result.textContent = "Registration Successful!";
            result.className = "success";

            console.log("Email:", email.value.trim());
            console.log("Password is valid!");

        }
        else {

            result.textContent = "Please fix the errors!";
           result.className = "error";

        }
    }
});
