
// EduMate AI - Website interactions

document.addEventListener("DOMContentLoaded", function () {

    // Welcome message in browser console
    console.log("Welcome to EduMate AI!");

    // Smooth navigation for internal links
    const navigationLinks = document.querySelectorAll('a[href^="#"]');

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (targetId && targetId.length > 1) {
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    event.preventDefault();
                    targetSection.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });

});
