// STYLEKART AUTHENTICATION

// Show / Hide Password
const showPassword = document.getElementById("showPassword");

if (showPassword) {
    showPassword.addEventListener("change", function () {
        const password = document.getElementById("password");
        password.type = this.checked ? "text" : "password";
    });
}

// SIGN UP
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        let users = JSON.parse(localStorage.getItem("stylekartUsers")) || [];

        if (users.some(user => user.email === email)) {
            alert("This email is already registered!");
            return;
        }

        users.push({ name, email, password });

        localStorage.setItem("stylekartUsers", JSON.stringify(users));

        alert("Account created successfully! Please login.");
        window.location.href = "login.html";
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        let users = JSON.parse(localStorage.getItem("stylekartUsers")) || [];

        const user = users.find(
            user => user.email === email && user.password === password
        );

        if (user) {
            localStorage.setItem("stylekartCurrentUser", JSON.stringify({
                name: user.name,
                email: user.email
            }));

            alert("Login successful! Welcome " + user.name);
            window.location.href = "index.html";
        } else {
            alert("Invalid email or password. Please sign up first.");
        }
    });
}