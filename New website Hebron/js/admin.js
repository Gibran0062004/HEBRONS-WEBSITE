// -------------------------------
// Admin.js: Connect to Netlify CMS
// -------------------------------

// This assumes Netlify CMS is set up and pushing JSON data to /admin/data/
// For example: /admin/data/services.json, portfolio.json, testimonials.json

const fetchCMSData = async (type) => {
  try {
    const response = await fetch(`/admin/data/${type}.json`);
    if (!response.ok) throw new Error("Failed to load CMS data");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error loading ${type}:`, error);
    return [];
  }
};

// Load services from CMS
const loadServices = async () => {
  const services = await fetchCMSData("services");
  servicesContainer.innerHTML = ""; // Clear existing
  services.forEach((service) => createServiceCard(service));
};

// Load portfolio items from CMS
const loadPortfolio = async () => {
  const portfolio = await fetchCMSData("portfolio");
  portfolioContainer.innerHTML = ""; // Clear existing
  portfolio.forEach((item) => createPortfolioItem(item));
};

// Load testimonials from CMS
const loadTestimonials = async () => {
  const testimonials = await fetchCMSData("testimonials");
  testimonialsContainer.innerHTML = ""; // Clear existing
  testimonials.forEach((testi) => createTestimonial(testi));
};

// Initialize CMS data
const initCMS = () => {
  loadServices();
  loadPortfolio();
  loadTestimonials();
};

// Run on page load
document.addEventListener("DOMContentLoaded", initCMS);
