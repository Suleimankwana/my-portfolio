// Welcome message
console.log("Welcome To My Portfolio");

// Explore button functionality
const ExploreButton = document.querySelector("button");

ExploreButton.addEventListener("click", function() {
    document.getElementById("#projects").scrollIntoView({
        behaviour:"smooth"
    });
});

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("theme", isDark? "dark" :"light");

    updateThemeButton();

}

function updateThemeButton() {
    const button = document.getElementById("theme-toggle");
    if (button) {
        if
        (document.body.classList.contains("dark-mode")) {
            button.textContent= "Light Mode"
        } else {
            button.textContent= "Dark Mode"
        }
    }
}

const savedTheme = localStorage.getItem("theme");

if (savedTheme == "dark") {
    document.body.classList.addP("dark-mode")
}

updateThemeButton();