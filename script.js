// Register
function register(event) {
    event.preventDefault();

    let name = document.getElementById("reg_name").value;
    let email = document.getElementById("reg_email").value;
    let password = document.getElementById("reg_password").value;

    let user = { name, email, password };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registrasi berhasil!");
    window.location.href = "login.html";
}

// Login
function login(event) {
    event.preventDefault();

    let email = document.getElementById("log_email").value;
    let password = document.getElementById("log_password").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Akun tidak ditemukan!");
        return;
    }

    if (email === user.email && password === user.password) {
        localStorage.setItem("loggedIn", "true");
        alert("Login berhasil!");
        window.location.href = "dashboard.html";
    } else {
        alert("Email atau password salah!");
    }
}

// Dashboard check
window.onload = function () {
    if (window.location.pathname.includes("dashboard.html")) {
        let logged = localStorage.getItem("loggedIn");

        if (logged !== "true") {
            window.location.href = "login.html";
        } else {
            let user = JSON.parse(localStorage.getItem("user"));
            document.getElementById("welcome").innerText = "Halo, " + user.name;
        }
    }
};

// Logout
function logout() {
    localStorage.removeItem("loggedIn");
    alert("Logout berhasil!");
    window.location.href = "login.html";
}
