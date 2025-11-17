// -------------------------------
// Theme Switching
// -------------------------------
// Theme toggle button
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
});
const themeToggle = () => {
  document.body.classList.toggle("light-theme");
};

// Example: Toggle theme every 5 seconds (for testing)
// You can later replace this with a button event
// setInterval(themeToggle, 5000);

// -------------------------------
// Background Video Control
// -------------------------------
const bgVideo = document.getElementById("bg-video");

const changeBackgroundVideo = (videoSrc) => {
  bgVideo.src = videoSrc;
  bgVideo.play();
};

// -------------------------------
// Load CMS Data Dynamically
// -------------------------------
const servicesContainer = document.getElementById("services-container");
const portfolioContainer = document.getElementById("portfolio-container");
const testimonialsContainer = document.getElementById("testimonials-container");

// Function to create a service card
const createServiceCard = (service) => {
  const div = document.createElement("div");
  div.classList.add("service-card");
  div.innerHTML = `
        <h3>${service.title}</h3>
        <p>${service.description}</p>
    `;
  servicesContainer.appendChild(div);
};

// Function to create a portfolio item
const createPortfolioItem = (item) => {
  const div = document.createElement("div");
  div.classList.add("portfolio-item");
  div.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
    `;
  portfolioContainer.appendChild(div);
};

// Function to create a testimonial
const createTestimonial = (testi) => {
  const div = document.createElement("div");
  div.classList.add("testimonial");
  div.innerHTML = `
        <p>"${testi.message}"</p>
        <h4>- ${testi.author}</h4>
    `;
  testimonialsContainer.appendChild(div);
};

// Example: Dummy data for testing before CMS
const exampleServices = [
  { title: "Web Design", description: "Modern & responsive websites." },
  { title: "SEO Optimization", description: "Improve your search rankings." },
];

const examplePortfolio = [
  {
    title: "Project One",
    description: "Awesome project demo.",
    image: "assets/img/sample1.jpg",
  },
  {
    title: "Project Two",
    description: "Another cool project.",
    image: "assets/img/sample2.jpg",
  },
];

const exampleTestimonials = [
  { author: "John Doe", message: "Great service!" },
  { author: "Jane Smith", message: "Highly recommended." },
];

// Load dummy data (later replaced by CMS)
exampleServices.forEach(createServiceCard);
examplePortfolio.forEach(createPortfolioItem);
exampleTestimonials.forEach(createTestimonial);
