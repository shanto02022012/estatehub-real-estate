const properties = [
  {
    id: 1,
    title: "The Green Residence",
    type: "Apartment",
    purpose: "Buy",
    location: "Gulshan, Dhaka",
    price: "৳ 1.85 Crore",
    beds: 3,
    baths: 3,
    area: "1,850 sqft",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
    description: "A spacious modern apartment concept featuring elegant interiors, generous natural light and comfortable living spaces. This is a fictional demo listing."
  },
  {
    id: 2,
    title: "Willow Garden House",
    type: "House",
    purpose: "Buy",
    location: "Uttara, Dhaka",
    price: "৳ 2.40 Crore",
    beds: 4,
    baths: 3,
    area: "2,400 sqft",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85",
    description: "A contemporary family house concept with a welcoming exterior, comfortable rooms and a peaceful residential feel. This is a fictional demo listing."
  },
  {
    id: 3,
    title: "The Urban Loft",
    type: "Apartment",
    purpose: "Rent",
    location: "Banani, Dhaka",
    price: "৳ 65,000 / month",
    beds: 2,
    baths: 2,
    area: "1,250 sqft",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    description: "A stylish apartment concept with a modern open-plan interior and carefully selected finishes. This is a fictional demo listing."
  },
  {
    id: 4,
    title: "Palm View Villa",
    type: "Villa",
    purpose: "Buy",
    location: "Purbachal, Dhaka",
    price: "৳ 3.75 Crore",
    beds: 5,
    baths: 4,
    area: "3,200 sqft",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85",
    description: "A spacious villa concept with a distinctive modern design and generous outdoor surroundings. This is a fictional demo listing."
  },
  {
    id: 5,
    title: "City Nest Apartment",
    type: "Apartment",
    purpose: "Rent",
    location: "Dhanmondi, Dhaka",
    price: "৳ 45,000 / month",
    beds: 3,
    baths: 2,
    area: "1,400 sqft",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    description: "A bright apartment concept designed around practical everyday living, with comfortable bedrooms and a welcoming lounge. This is a fictional demo listing."
  },
  {
    id: 6,
    title: "The Modern Retreat",
    type: "House",
    purpose: "Buy",
    location: "Savar, Dhaka",
    price: "৳ 1.35 Crore",
    beds: 4,
    baths: 3,
    area: "2,100 sqft",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
    description: "A modern home concept with clean architectural lines, a relaxed atmosphere and functional living areas. This is a fictional demo listing."
  }
];

const propertyGrid = document.getElementById("propertyGrid");
const noResults = document.getElementById("noResults");
const locationSearch = document.getElementById("locationSearch");
const typeFilter = document.getElementById("typeFilter");
const purposeFilter = document.getElementById("purposeFilter");

let activePurpose = "all";

function renderProperties() {
  const keyword = locationSearch.value.trim().toLowerCase();
  const selectedType = typeFilter.value;
  const selectedPurpose = purposeFilter.value;

  const filteredProperties = properties.filter(property => {
    const matchesKeyword =
      property.title.toLowerCase().includes(keyword) ||
      property.location.toLowerCase().includes(keyword) ||
      property.type.toLowerCase().includes(keyword);

    const matchesType =
      selectedType === "all" || property.type === selectedType;

    const matchesPurpose =
      selectedPurpose === "all" || property.purpose === selectedPurpose;

    const matchesTab =
      activePurpose === "all" || property.purpose === activePurpose;

    return matchesKeyword && matchesType && matchesPurpose && matchesTab;
  });

  propertyGrid.innerHTML = "";

  noResults.hidden = filteredProperties.length !== 0;

  filteredProperties.forEach(property => {
    const card = document.createElement("article");
    card.className = "property-card";

    card.innerHTML = `
      <div class="property-image">
        <img src="${property.image}" alt="${property.title}" loading="lazy">
        <span class="property-tag">${property.purpose === "Buy" ? "For Sale" : "For Rent"}</span>
      </div>
      <div class="property-content">
        <span class="property-type">${property.type}</span>
        <h3>${property.title}</h3>
        <p class="property-location">⌖ ${property.location}</p>
        <div class="property-specs">
          <span>♧ ${property.beds} Beds</span>
          <span>◇ ${property.baths} Baths</span>
          <span>▱ ${property.area}</span>
        </div>
        <div class="property-bottom">
          <div class="property-price">
            ${property.price}
            <small>${property.purpose === "Buy" ? "Asking price (demo)" : "Monthly rent (demo)"}</small>
          </div>
          <button class="details-button" data-id="${property.id}">View details ↗</button>
        </div>
      </div>
    `;

    propertyGrid.appendChild(card);
  });

  document.querySelectorAll(".details-button").forEach(button => {
    button.addEventListener("click", () => {
      const property = properties.find(
        item => item.id === Number(button.dataset.id)
      );

      if (property) openPropertyModal(property);
    });
  });
}

// Search
document.getElementById("searchButton").addEventListener("click", () => {
  activePurpose = "all";

  document.querySelectorAll(".filter-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.filter === "all");
  });

  renderProperties();

  document.getElementById("properties").scrollIntoView({
    behavior: "smooth"
  });
});

locationSearch.addEventListener("input", renderProperties);
typeFilter.addEventListener("change", renderProperties);
purposeFilter.addEventListener("change", renderProperties);

// Property tabs
document.querySelectorAll(".filter-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    activePurpose = tab.dataset.filter;

    document.querySelectorAll(".filter-tab").forEach(item => {
      item.classList.remove("active");
    });

    tab.classList.add("active");
    purposeFilter.value = "all";

    renderProperties();
  });
});

// Property details modal
const modal = document.getElementById("propertyModal");

function openPropertyModal(property) {
  document.getElementById("modalImage").src = property.image;
  document.getElementById("modalImage").alt = property.title;
  document.getElementById("modalTag").textContent =
    property.purpose === "Buy" ? "For Sale" : "For Rent";
  document.getElementById("modalTitle").textContent = property.title;
  document.getElementById("modalLocation").textContent =
    "⌖ " + property.location;
  document.getElementById("modalPrice").textContent = property.price;

  document.getElementById("modalSpecs").innerHTML = `
    <span>♧ ${property.beds} Bedrooms</span>
    <span>◇ ${property.baths} Bathrooms</span>
    <span>▱ ${property.area}</span>
    <span>${property.type}</span>
  `;

  document.getElementById("modalDescription").textContent =
    property.description;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closePropertyModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.getElementById("modalClose").addEventListener("click", closePropertyModal);
document.getElementById("modalBackdrop").addEventListener("click", closePropertyModal);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePropertyModal();
});

document.getElementById("modalContact").addEventListener("click", closePropertyModal);

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// Demo contact form
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const formNotice = document.getElementById("formNotice");
  formNotice.textContent =
    "Demo only: no message was sent or stored.";

  event.target.reset();
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Initial property display
renderProperties();