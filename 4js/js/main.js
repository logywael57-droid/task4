var signupEmail = document.getElementById("signupEmail");
var signupPassword = document.getElementById("signupPassword");
var signinEmail = document.getElementById("signinEmail");
var signinPassword = document.getElementById("signinPassword");

var incorrect = document.getElementById("incorrect");
var signupMsg = document.getElementById("signupMsg");

var usersList = [];
if (localStorage.getItem("users")) {
    usersList = JSON.parse(localStorage.getItem("users"));
}

// Sign Up
function signup() {
    if (!signupEmail.value || !signupPassword.value) {
        signupMsg.innerHTML = "All inputs are required!";
        signupMsg.className = "text-danger fw-bold mt-2";
        return;
    }

    if (!validateEmail(signupEmail.value)) {
        signupMsg.innerHTML = "Email Not Valid!";
        signupMsg.className = "text-danger fw-bold mt-2";
        return;
    }

    if (isEmailExist(signupEmail.value)) {
        signupMsg.innerHTML = "Email Already Exists!";
        signupMsg.className = "text-danger fw-bold mt-2";
        return;
    }

    var newUser = {
        email: signupEmail.value,
        password: signupPassword.value
    };
    usersList.push(newUser);
    localStorage.setItem("users", JSON.stringify(usersList));

    signupMsg.innerHTML = "Success ✅ You Can Login Now!";
    signupMsg.className = "text-success fw-bold mt-2";

    signupEmail.value = "";
    signupPassword.value = "";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
}

// Login
function login() {
    if (!signinEmail.value || !signinPassword.value) {
        incorrect.innerHTML = "All inputs are required!";
        incorrect.className = "text-danger fw-bold mt-2";
        return;
    }

    for (var i = 0; i < usersList.length; i++) {
        if (usersList[i].email === signinEmail.value && usersList[i].password === signinPassword.value) {
            localStorage.setItem("currentUser", signinEmail.value);
            window.location.href = "dashboard.html";
            return;
        }
    }

    incorrect.innerHTML = "Email or Password Not Correct!";
    incorrect.className = "text-danger fw-bold mt-2";
}

// Logout
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// Display user email
function displayUser() {
    var email = localStorage.getItem("currentUser");
    if (email) {
        document.getElementById("userEmail").innerHTML = email;
        document.getElementById("welcomeText").innerHTML = "Welcome";
    } else {
        window.location.href = "index.html";
    }
}

// Run displayUser if on dashboard
if (window.location.pathname.includes("dashboard.html")) {
    displayUser();
}

// Helper
function validateEmail(email) {
    var regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    return regex.test(email);
}

function isEmailExist(email) {
    return usersList.some(user => user.email === email);
}
