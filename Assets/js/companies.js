document.addEventListener("DOMContentLoaded", function () { 
    
    const companies = [
    { name: "Google", industry: "Technology", roles: "200+ open roles", logo: "./Assets/images/img3.png" },
    { name: "Microsoft", industry: "Technology", roles: "150+ open roles", logo: "./Assets/images/img4.png" },
    { name: "Amazon", industry: "E-commerce", roles: "300+ open roles", logo: "./Assets/images/img5.png" },
    { name: "Netflix", industry: "Entertainment", roles: "50+ open roles", logo: "./Assets/images/img6.png" },
    { name: "Accenture", industry: "Consulting", roles: "100+ open roles", logo: "./Assets/images/img7.png" },
    { name: "Zoho", industry: "IT", roles: "80+ open roles", logo: "./Assets/images/img8.png" }
  ];

  const companyGrid = document.getElementById("companyGrid");

  // Generate cards dynamically
  companies.forEach(company => {
    const card = document.createElement("div");
    card.classList.add("company-card");

    card.innerHTML = `
      <img src="${company.logo}" alt="${company.name}">
      <h3>${company.name}</h3>
      <p>${company.industry} | ${company.roles}</p>
      <a href="job.html?company=${encodeURIComponent(company.name)}">View Jobs</a>
    `;

    companyGrid.appendChild(card);
  });
    const searchInput = document.getElementById("companySearch");
    const searchBtn = document.getElementById("searchBtn");
    const noResults = document.getElementById("noResults");

    function filterCompanies() {
      const searchText = searchInput.value.toLowerCase();
      let found = false;

      const companyCards = document.querySelectorAll(".company-card");

      companyCards.forEach(card => {
        const companyName = card.querySelector("h3").textContent.toLowerCase();
        const companyInfo = card.querySelector("p").textContent.toLowerCase();

        if (companyName.includes(searchText) || companyInfo.includes(searchText)) {
          card.style.display = "";
          found = true;
        } else {
          card.style.display = "none";
        }
      });

      noResults.classList.toggle("hidden", found);
    }

    searchBtn.addEventListener("click", filterCompanies);
    searchInput.addEventListener("input", filterCompanies);
});    