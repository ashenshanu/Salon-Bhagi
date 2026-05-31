document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");

    // The navbar now has a solid background by default matching the screenshot's clean UI, 
    // but you can retain the scroll class if you want to add deeper shadows on scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
});