const password = document.getElementById("password");
const fill = document.getElementById("fill");
const msg = document.getElementById("msg");
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
    password.type = password.type === "password" ? "text" : "password";
});

password.addEventListener("input", () => {
    let val = password.value;
    let strength = 0;

    if (val.length >= 8) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[a-z]/.test(val)) strength++;
    if (/\d/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    let percent = (strength / 5) * 100;
    fill.style.width = percent + "%";

    if (strength <= 2) {
        fill.style.background = "#ef4444";
        msg.textContent = "Weak password";
        msg.style.color = "#ef4444";
    }
    else if (strength <= 4) {
        fill.style.background = "#f59e0b";
        msg.textContent = "Medium password";
        msg.style.color = "#f59e0b";
    }
    else {
        fill.style.background = "#22c55e";
        msg.textContent = "Strong password";
        msg.style.color = "#22c55e";
    }
});

// validation
document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (regex.test(password.value)) {
        alert("Access Granted 🚀");
    } else {
        alert("Password must include uppercase, lowercase, number & special character");
    }
});