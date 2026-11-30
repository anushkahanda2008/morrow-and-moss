const form = document.querySelector(".reservation-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("successMessage").style.display = "block";

    form.reset();
});