function toggleMenu() {
    var links = document.getElementById("navLinks");
    var button = document.querySelector(".menu-btn");

    if (!links) {
        return;
    }

    links.classList.toggle("show");

    if (button) {
        var isOpen = links.classList.contains("show");
        button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }
}
