document.addEventListener("DOMContentLoaded", () => {
    const cityFilter = document.getElementById("filter-city");
    const typeFilter = document.getElementById("filter-type");
    const amenityFilters = document.querySelectorAll(".filter-amenity");
    const spaceCards = document.querySelectorAll(".space-card");

    if (cityFilter && typeFilter) {
        function filterSpaces() {
            const selectedCity = cityFilter.value;
            const selectedType = typeFilter.value;
            
            const selectedAmenities = Array.from(amenityFilters)
                .filter(cb => cb.checked)
                .map(cb => cb.value);

            spaceCards.forEach(card => {
                const cardCity = card.getAttribute("data-city");
                const cardType = card.getAttribute("data-type");
                
                const cardAmenitiesAttr = card.getAttribute("data-amenities");
                const cardAmenities = cardAmenitiesAttr ? cardAmenitiesAttr.split(" ") : [];

                const matchesCity = (selectedCity === "all" || cardCity === selectedCity);
                const matchesType = (selectedType === "all" || cardType === selectedType);
                const matchesAmenities = selectedAmenities.every(amenity => cardAmenities.includes(amenity));

                if (matchesCity && matchesType && matchesAmenities) {
                    card.style.display = "flex"; 
                } else {
                    card.style.display = "none";
                }
            });
        }
        
        cityFilter.addEventListener("change", filterSpaces);
        typeFilter.addEventListener("change", filterSpaces);
        amenityFilters.forEach(checkbox => checkbox.addEventListener("change", filterSpaces));
    }
});