// Get query parameter from URL
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}
document.addEventListener("DOMContentLoaded", function () {
// Job Data
const jobs = [
  {
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    category: "IT",
    description: "Work on modern web technologies like React and Angular."
  },
  {
    title: "Digital Marketing Executive",
    company: "Amazon",
    location: "Hyderabad",
    category: "Marketing",
    description: "Plan and execute marketing campaigns across platforms."
  },
  {
    title: "Data Analyst",
    company: "Microsoft",
    location: "Hyderabad",
    category: "Data Science",
    description: "Analyze business data and generate insights to support decision-making."
  },
  {
    title: "Backend Developer",
    company: "Flipkart",
    location: "Bengaluru",
    category: "Software Development",
    description: "Build scalable backend APIs and integrate with frontend applications."
  },
  {
    title: "Graphic Designer",
    company: "Canva",
    location: "Mumbai",
    category: "Design",
    description: "Create visually appealing designs for marketing and branding purposes."
  },
  {
    title: "Project Manager",
    company: "TCS",
    location: "Kolkata",
    category: "Management",
    description: "Oversee project development and ensure timely delivery of milestones."
  },
  {
    title: "Cybersecurity Engineer",
    company: "Cisco",
    location: "Delhi",
    category: "Security",
    description: "Protect company systems from cyber threats and ensure data security."
  },
  {
    title: "Mobile App Developer",
    company: "Zomato",
    location: "Gurugram",
    category: "Software Development",
    description: "Develop mobile applications for Android and iOS platforms."
  },
  {
    title: "Content Writer",
    company: "Byju’s",
    location: "Bengaluru",
    category: "Content",
    description: "Write engaging and SEO-optimized content for blogs and marketing campaigns."
  },
  {
    title: "HR Executive",
    company: "Infosys",
    location: "Mysuru",
    category: "Human Resources",
    description: "Manage recruitment processes and employee relations."
  },
  {
    title: "Financial Analyst",
    company: "HDFC Bank",
    location: "Mumbai",
    category: "Finance",
    description: "Analyze financial data and prepare business reports."
  },
  {
    title: "UI/UX Designer",
    company: "Adobe",
    location: "Pune",
    category: "Design",
    description: "Design modern and user-friendly digital products."
  }
];


const jobsContainer = document.getElementById("jobsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const formContainer = document.getElementById("applyForm");
    const submitBtn = document.getElementById("submitApplication");
    const confirmationBox = document.getElementById("confirmationBox");
    const overlay = document.getElementById("popupOverlay");

    const formJobTitleEl = document.getElementById("formJobTitle");
    const jobTitleEl = document.getElementById("jobTitle");
    const userNameEl = document.getElementById("userName");
    const userEmailEl = document.getElementById("userEmail");
    const userPhoneEl = document.getElementById("userPhone");
    const userResumeEl = document.getElementById("userResume");

    let selectedJob = null;


// Companies Page Using Search Functionality

const companyFilter = getQueryParam("company");

    // ================== LOCAL STORAGE HELPERS ==================
function getAppliedJobs() {
  return JSON.parse(localStorage.getItem("appliedJobs")) || [];
}

function saveAppliedJob(jobData) {
  const appliedJobs = getAppliedJobs();
  appliedJobs.push(jobData);
  localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));
}

function hasApplied(jobTitle, company, email) {
  const appliedJobs = getAppliedJobs();
  return appliedJobs.some(job => job.title === jobTitle && job.company === company && job.email === email);
}

// ================== RENDER JOBS ==================
// Render Jobs
function renderJobs(filterText = "", filterCategory = "all") {
  jobsContainer.innerHTML = "";
  const searchText = filterText.toLowerCase();
  const filteredJobs = jobs.filter(job => {
    const matchesText = job.title.toLowerCase().includes(filterText.toLowerCase()) || 
      job.company.toLowerCase().includes(searchText) || 
      job.location.toLowerCase().includes(searchText);
    const matchesCategory = filterCategory === "all" || job.category === filterCategory;
    return matchesText && matchesCategory;
  });

  if (filteredJobs.length === 0) {
    jobsContainer.innerHTML = '<p class="nofound">No jobs found.</p>';
    return;
  }

  filteredJobs.forEach((job, index) => {
    const jobCard = document.createElement("div");
    jobCard.classList.add("job-card");
    jobCard.innerHTML = `
      <span class="category">${job.category}</span>
      <h3>${job.title}</h3>
      <p><strong>${job.company}</strong> - ${job.location}</p>
      <p>${job.description}</p>
      <button class="applyNowBtn">Apply Now</button>
    `;
    jobsContainer.appendChild(jobCard);

    // Attach event for Apply Now
        const applyBtn = jobCard.querySelector(".applyNowBtn");
        applyBtn.addEventListener("click", () => {
          selectedJob = job;

          const email = document.getElementById("email")?.value;
          if (email && hasApplied(job.title, job.company, email)) {
            alert("⚠️ You have already applied for this job.");
            return;
          }
          formJobTitleEl.textContent = `${job.title} - ${job.company}`;
          overlay.style.display = "flex"; 
          formContainer.style.display = "block";
          confirmationBox.style.display = "none";
        });
      });
}

// Event Listeners
searchInput.addEventListener("input", () => {
  renderJobs(searchInput.value, categoryFilter.value);
});

categoryFilter.addEventListener("change", () => {
  renderJobs(searchInput.value, categoryFilter.value);
});


// On Submit Application
    submitBtn.addEventListener("click", () => {
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const phone = document.getElementById("phone").value;
      const resume = document.getElementById("resume").files[0];

      if (!name || !email || !phone || !resume) {
        alert("⚠️ Please fill all fields!");
        return;
      }

      jobTitleEl.textContent = `${selectedJob.title} - ${selectedJob.company}`;
      userNameEl.textContent = name;
      userEmailEl.textContent = email;
      userPhoneEl.textContent = phone;
      
       // ✅ Create temporary link for the uploaded file
        const resumeURL = URL.createObjectURL(resume);
        userResumeEl.href = resumeURL;
        userResumeEl.textContent = "View Resume";
        userResumeEl.setAttribute("target", "_blank");

      // ✅ Save to localStorage
      saveAppliedJob({
        title: selectedJob.title,
        company: selectedJob.company,
        name,
        email,
        phone,
        resumeName: resume.name,
        appliedAt: new Date().toLocaleString()
      });

        formContainer.style.display = "none";
        confirmationBox.style.display = "block";
        overlay.style.display = "flex";

      setTimeout(() => {
        closePopup();
        URL.revokeObjectURL(resumeURL);
      }, 5000);
    });

    function closePopup() {
      overlay.style.display = "none";
      formContainer.style.display = "none";
      confirmationBox.style.display = "none";
    }


    // If company filter exists → prefill
    if (companyFilter) {
      if (searchInput) {
        searchInput.value = companyFilter;
      }
      renderJobs(companyFilter.toLowerCase(), "all");
    } else {
      renderJobs(); // ✅ Default render
    }
  });