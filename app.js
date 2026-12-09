const aliasMap = { bangalore: "Bengaluru", gurgaon: "Gurugram", delhi: "New Delhi", "navi mumbai": "Mumbai" };
const normalizeCity = (city) => {
  const cleaned = city.trim().toLowerCase();
  return aliasMap[cleaned] || cleaned.replace(/\b\w/g, (letter) => letter.toUpperCase());
};
const minYears = (experience) => {
  const value = experience.trim().toLowerCase();
  if (value.includes("fresher") || value.includes("intern")) return 0;
  const number = value.match(/\d+/);
  return number ? Number(number[0]) : null;
};

const jobsNode = document.querySelector("#jobs");
const citySelect = document.querySelector("#city");
const searchInput = document.querySelector("#search");
const countNode = document.querySelector("#result-count");
let fresherJobs = [];

function renderJobs() {
  const city = citySelect.value;
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = fresherJobs.filter((job) =>
    (!city || job.city === city) &&
    (!query || `${job.title} ${job.company}`.toLocaleLowerCase().includes(query))
  );

  countNode.textContent = `${filtered.length} ${filtered.length === 1 ? "role" : "roles"}`;
  if (!filtered.length) {
    jobsNode.innerHTML = '<p class="state">No roles match those filters. Try another search.</p>';
    return;
  }

  jobsNode.innerHTML = filtered.map((job) => `
    <article class="job">
      <div class="job-main">
        <h3 class="job-title">${escapeHTML(job.title)}</h3>
        <div class="company">${escapeHTML(job.company)} · ${escapeHTML(job.city)}</div>
      </div>
      <div class="job-meta"><span class="tag">${escapeHTML(job.experience)}</span><time datetime="${escapeHTML(job.posted_on)}">${formatDate(job.posted_on)}</time></div>
    </article>`).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" }).format(new Date(`${value}T00:00:00`));
}

async function loadJobs() {
  try {
    const response = await fetch("data/jobs.json");
    if (!response.ok) throw new Error("Could not load jobs");
    const jobs = await response.json();
    const seen = new Set();
    fresherJobs = jobs
      .filter((job) => { const years = minYears(job.experience); return years !== null && years <= 1; })
      .map((job) => ({ ...job, city: normalizeCity(job.city) }))
      .filter((job) => {
        const key = [job.company, job.title, job.city].map((part) => part.trim().toLocaleLowerCase()).join("|");
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => b.posted_on.localeCompare(a.posted_on));

    [...new Set(fresherJobs.map((job) => job.city))].sort().forEach((city) => {
      citySelect.add(new Option(city, city));
    });
    renderJobs();
  } catch (error) {
    jobsNode.innerHTML = '<p class="state error">Couldn’t load jobs. Start the page from the project folder’s local server.</p>';
    countNode.textContent = "";
  }
}

citySelect.addEventListener("change", renderJobs);
searchInput.addEventListener("input", renderJobs);
loadJobs();
