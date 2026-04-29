const newsItems = [
  {
    category: "University",
    date: "April 28, 2026",
    title: "New university pathway brief released for autumn applicants",
    summary:
      "The updated pathway brief outlines admissions timelines, document milestones, and interview expectations for students preparing autumn applications.",
    href: "./news-university-pathway-brief.html"
  },
  {
    category: "Scholarship",
    date: "April 23, 2026",
    title: "Merit scholarship advisory sessions open for foundation candidates",
    summary:
      "Students entering the foundation track can now book dedicated consultations focused on eligibility, application planning, and supporting materials.",
    href: "./news-scholarship-advisory-sessions.html"
  },
  {
    category: "Culture",
    date: "April 19, 2026",
    title: "Language and culture seminar series adds local museum partnership",
    summary:
      "A new partnership will give students access to guided visits and reflective workshops designed to deepen cultural understanding beyond the classroom.",
    href: "./news-culture-museum-partnership.html"
  },
  {
    category: "Activity",
    date: "April 14, 2026",
    title: "Spring arrival orientation week schedule now available",
    summary:
      "Incoming students can review airport pick-up windows, campus induction events, neighbourhood tours, and practical first-week activities.",
    href: "./news-activity-orientation-week.html"
  }
];

const newsButtons = document.querySelectorAll("[data-news-filter]");
const newsListNode = document.getElementById("news-list");

function renderNews(filterKey) {
  if (!newsListNode) {
    return;
  }

  const filteredItems =
    filterKey === "all" ? newsItems : newsItems.filter((item) => item.category === filterKey);

  newsListNode.innerHTML = "";

  filteredItems.forEach((item) => {
    const article = document.createElement("article");
    article.className = "news-item";

    const meta = document.createElement("div");
    meta.className = "news-item-meta";
    meta.innerHTML = `<span>${item.category}</span><span>${item.date}</span>`;

    const titleLink = document.createElement("a");
    titleLink.className = "news-item-title";
    titleLink.href = item.href;
    titleLink.textContent = item.title;

    const summary = document.createElement("p");
    summary.textContent = item.summary;

    article.appendChild(meta);
    article.appendChild(titleLink);
    article.appendChild(summary);
    newsListNode.appendChild(article);
  });

  newsButtons.forEach((button) => {
    const isActive = button.dataset.newsFilter === filterKey;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

newsButtons.forEach((button) => {
  button.addEventListener("click", () => {
    renderNews(button.dataset.newsFilter);
  });
});

renderNews("all");
