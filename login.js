function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    if (email === "" || password === "") {
        error.innerText = "Email and Password are required";
        return;
    }

    if (!isValidUser(email, password)) {
        error.innerText = "Invalid email or password";
        return;
    }

    window.location.href = "movie.html";
}
