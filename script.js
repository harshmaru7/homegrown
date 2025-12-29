// Brand data - embedded for simplicity (no database needed for <1000 brands)
const brandsData = [
  { id: 1, name: "Boat", category: "Electronics", homegrown: true, madeInIndia: true, foundedYear: 2016, website: "https://www.boat-lifestyle.com", parentCompany: "Imagine Marketing", verified: true, description: "Audio equipment and wearables brand" },
  { id: 2, name: "Mamaearth", category: "Beauty & Personal Care", homegrown: true, madeInIndia: true, foundedYear: 2016, website: "https://mamaearth.in", parentCompany: "Honasa Consumer", verified: true, description: "Toxin-free skincare and baby care products" },
  { id: 3, name: "Noise", category: "Electronics", homegrown: true, madeInIndia: true, foundedYear: 2014, website: "https://www.gonoise.com", parentCompany: "Nexxbase Marketing", verified: true, description: "Smart wearables and audio devices" },
  { id: 4, name: "Paper Boat", category: "Food & Beverages", homegrown: true, madeInIndia: true, foundedYear: 2013, website: "https://paperboatdrinks.com", parentCompany: "Hector Beverages", verified: true, description: "Traditional Indian beverages" },
  { id: 5, name: "FabIndia", category: "Fashion & Lifestyle", homegrown: true, madeInIndia: true, foundedYear: 1960, website: "https://www.fabindia.com", parentCompany: "Fabindia Overseas Pvt Ltd", verified: true, description: "Traditional Indian garments and home products" },
  { id: 6, name: "Wow Skin Science", category: "Beauty & Personal Care", homegrown: true, madeInIndia: true, foundedYear: 2014, website: "https://www.buywow.in", parentCompany: "Fit & Glow Healthcare", verified: true, description: "Natural skincare and haircare products" },
  { id: 7, name: "Lenskart", category: "Fashion & Lifestyle", homegrown: true, madeInIndia: true, foundedYear: 2010, website: "https://www.lenskart.com", parentCompany: "Lenskart Solutions", verified: true, description: "Eyewear and optical products" },
  { id: 8, name: "Haldirams", category: "Food & Beverages", homegrown: true, madeInIndia: true, foundedYear: 1937, website: "https://www.haldirams.com", parentCompany: "Haldirams", verified: true, description: "Traditional Indian snacks and sweets" },
  { id: 9, name: "Titan", category: "Fashion & Lifestyle", homegrown: true, madeInIndia: true, foundedYear: 1984, website: "https://www.titan.co.in", parentCompany: "Titan Company Limited (Tata Group)", verified: true, description: "Watches, jewelry, and eyewear" },
  { id: 10, name: "Amul", category: "Food & Beverages", homegrown: true, madeInIndia: true, foundedYear: 1946, website: "https://amul.com", parentCompany: "Gujarat Cooperative Milk Marketing Federation", verified: true, description: "Dairy products cooperative" },
  { id: 11, name: "Bajaj", category: "Electronics", homegrown: true, madeInIndia: true, foundedYear: 1938, website: "https://www.bajajelectricals.com", parentCompany: "Bajaj Group", verified: true, description: "Consumer electronics and appliances" },
  { id: 12, name: "Patanjali", category: "FMCG", homegrown: true, madeInIndia: true, foundedYear: 2006, website: "https://www.patanjaliayurved.net", parentCompany: "Patanjali Ayurved", verified: true, description: "Ayurvedic and natural products" },
  { id: 13, name: "Zomato", category: "Technology", homegrown: true, madeInIndia: true, foundedYear: 2008, website: "https://www.zomato.com", parentCompany: "Zomato Limited", verified: true, description: "Food delivery and restaurant discovery platform" },
  { id: 14, name: "Nykaa", category: "Beauty & Personal Care", homegrown: true, madeInIndia: true, foundedYear: 2012, website: "https://www.nykaa.com", parentCompany: "FSN E-Commerce Ventures", verified: true, description: "Beauty and fashion e-commerce platform" },
  { id: 15, name: "Tata", category: "Conglomerate", homegrown: true, madeInIndia: true, foundedYear: 1868, website: "https://www.tata.com", parentCompany: "Tata Group", verified: true, description: "Indias largest and oldest conglomerate" },
  { id: 16, name: "Infosys", category: "Technology", homegrown: true, madeInIndia: true, foundedYear: 1981, website: "https://www.infosys.com", parentCompany: "Infosys Limited", verified: true, description: "Global leader in IT services and consulting" },
  { id: 17, name: "Wipro", category: "Technology", homegrown: true, madeInIndia: true, foundedYear: 1945, website: "https://www.wipro.com", parentCompany: "Wipro Limited", verified: true, description: "Global IT services and consulting company" },
  { id: 18, name: "Bewakoof", category: "Fashion & Lifestyle", homegrown: true, madeInIndia: true, foundedYear: 2012, website: "https://www.bewakoof.com", parentCompany: "Bewakoof Brands Pvt Ltd", verified: true, description: "Casual wear and pop culture merchandise" },
  { id: 19, name: "Urban Company", category: "Technology", homegrown: true, madeInIndia: true, foundedYear: 2014, website: "https://www.urbancompany.com", parentCompany: "Urban Company", verified: true, description: "Home services marketplace platform" },
  { id: 20, name: "Chai Point", category: "Food & Beverages", homegrown: true, madeInIndia: true, foundedYear: 2010, website: "https://www.chaipoint.com", parentCompany: "Mountain Trail Foods", verified: true, description: "Indias largest organized chai retailer" }
];

// DOM Elements
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const homegrownFilter = document.getElementById("homegrownFilter");
const brandsGrid = document.getElementById("brandsGrid");
const resultsCount = document.getElementById("resultsCount");
const brandForm = document.getElementById("brandForm");
const formMessage = document.getElementById("formMessage");
const totalBrandsEl = document.getElementById("totalBrands");
const verifiedBrandsEl = document.getElementById("verifiedBrands");
const totalCategoriesEl = document.getElementById("totalCategories");

// Categories for filter
const categories = [...new Set(brandsData.map((brand) => brand.category))].sort();

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  populateCategoryFilter();
  renderBrands(brandsData);
  updateStats();
  setupEventListeners();
});

// Update stats
function updateStats() {
  totalBrandsEl.textContent = brandsData.length;
  verifiedBrandsEl.textContent = brandsData.filter((b) => b.verified).length;
  totalCategoriesEl.textContent = categories.length;
}

// Populate category filter dropdown
function populateCategoryFilter() {
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

// Setup event listeners
function setupEventListeners() {
  searchInput.addEventListener("input", debounce(filterBrands, 300));
  categoryFilter.addEventListener("change", filterBrands);
  homegrownFilter.addEventListener("change", filterBrands);
  brandForm.addEventListener("submit", handleFormSubmit);

  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

// Debounce function for search optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Filter brands based on search and filters
function filterBrands() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;
  const homegrownValue = homegrownFilter.value;

  let filteredBrands = brandsData;

  if (searchTerm) {
    filteredBrands = filteredBrands.filter(
      (brand) =>
        brand.name.toLowerCase().includes(searchTerm) ||
        brand.description.toLowerCase().includes(searchTerm) ||
        brand.parentCompany.toLowerCase().includes(searchTerm)
    );
  }

  if (selectedCategory) {
    filteredBrands = filteredBrands.filter((brand) => brand.category === selectedCategory);
  }

  if (homegrownValue) {
    const isHomegrown = homegrownValue === "true";
    filteredBrands = filteredBrands.filter((brand) => brand.homegrown === isHomegrown);
  }

  renderBrands(filteredBrands);
}

// Render brands to the grid
function renderBrands(brands) {
  resultsCount.textContent = "Showing " + brands.length + " brand" + (brands.length !== 1 ? "s" : "");

  if (brands.length === 0) {
    brandsGrid.innerHTML = '<div class="no-results" style="grid-column: 1 / -1;"><h3>No brands found</h3><p>Try adjusting your search or filters</p></div>';
    return;
  }

  brandsGrid.innerHTML = brands.map((brand) => createBrandCard(brand)).join("");
}

// Create a brand card HTML
function createBrandCard(brand) {
  let badgesHtml = "";
  if (brand.homegrown) {
    badgesHtml += '<span class="badge badge-homegrown">Homegrown</span>';
  }
  if (brand.madeInIndia) {
    badgesHtml += '<span class="badge badge-made-in-india">Made in India</span>';
  }
  if (brand.verified) {
    badgesHtml += '<span class="badge badge-verified">Verified</span>';
  }

  return '<div class="brand-card">' +
    '<div class="brand-header">' +
      '<div>' +
        '<div class="brand-name">' + brand.name + '</div>' +
        '<div class="brand-category">' + brand.category + '</div>' +
      '</div>' +
      '<div class="brand-badges">' + badgesHtml + '</div>' +
    '</div>' +
    '<p style="font-size: 0.875rem; color: var(--text-secondary); margin: 0.5rem 0;">' + brand.description + '</p>' +
    '<div class="brand-details">' +
      '<div class="brand-detail">Founded: ' + brand.foundedYear + '</div>' +
      '<div class="brand-detail">Parent: ' + brand.parentCompany + '</div>' +
    '</div>' +
    '<a href="' + brand.website + '" target="_blank" rel="noopener noreferrer" class="brand-link">Visit Website &rarr;</a>' +
  '</div>';
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault();
  
  const formData = {
    brandName: document.getElementById("brandName").value,
    category: document.getElementById("brandCategory").value,
    foundedYear: document.getElementById("foundedYear").value,
    website: document.getElementById("brandWebsite").value,
    parentCompany: document.getElementById("parentCompany").value,
    description: document.getElementById("brandDescription").value,
    homegrown: document.getElementById("isHomegrown").checked,
    madeInIndia: document.getElementById("isMadeInIndia").checked,
    contactEmail: document.getElementById("contactEmail").value
  };

  // Store in localStorage for demo purposes
  const submissions = JSON.parse(localStorage.getItem("brandSubmissions") || "[]");
  submissions.push({ ...formData, submittedAt: new Date().toISOString() });
  localStorage.setItem("brandSubmissions", JSON.stringify(submissions));

  // Show success message
  brandForm.style.display = "none";
  formMessage.classList.add("show");

  // Reset form after 3 seconds
  setTimeout(() => {
    brandForm.reset();
    brandForm.style.display = "block";
    formMessage.classList.remove("show");
  }, 5000);
}
