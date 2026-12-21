// Welcome message
console.log("Welcome To My Portfolio");

// Explore button functionality
const ExploreButton = document.querySelector("button");

ExploreButton.addEventListener("click", function() {
    document.getElementById("#projects").scrollIntoView({
        behaviour:"smooth"
    });
});
