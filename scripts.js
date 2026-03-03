const toggleBtn = document.getElementById("theme-toggle");

// ===== LOAD THEME =====
window.onload = function () {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        toggleBtn.classList.replace("fa-sun", "fa-moon");
    }
};

// ===== CLICK CHANGE MODE =====
toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        toggleBtn.classList.replace("fa-sun", "fa-moon");
    } else {
        localStorage.setItem("theme", "light");
        toggleBtn.classList.replace("fa-moon", "fa-sun");
    }

});