function filterCards() {
    const selectedRating = document.getElementById("ratingFilter").value;
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const rating = card.getAttribute("data-rating");

        if (selectedRating === "0") {
            card.style.display = "block";
        } else {
            card.style.display = rating === selectedRating ? "block" : "none";
        }
    });
}