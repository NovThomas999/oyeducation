const teamContent = [
  {
    key: "admissions",
    title: "Admissions Advisory",
    summary:
      "Supports programme matching, application strategy, and document preparation for prospective international students.",
    responsibilities: [
      "Guide students toward suitable programmes and progression routes",
      "Review academic records, statements, and application documents",
      "Track key deadlines and admissions requirements",
      "Coordinate application readiness before submission"
    ],
    support:
      "This team helps students build a clear admissions roadmap, making sure each application step is aligned with academic goals and institutional expectations.",
    imageAlt: "Admissions advisory visual"
  },
  {
    key: "success",
    title: "Student Success",
    summary:
      "Coordinates onboarding, welfare touchpoints, and progression monitoring after students begin their studies.",
    responsibilities: [
      "Manage orientation and early-stage student transition support",
      "Monitor academic adaptation and key progression milestones",
      "Coordinate communication around student concerns and follow-up",
      "Connect students with the right internal support channels"
    ],
    support:
      "Student Success acts as a steady point of contact, helping learners settle in, stay informed, and move through their academic experience with continuity.",
    imageAlt: "Student success support visual"
  },
  {
    key: "partnerships",
    title: "Partnerships Office",
    summary:
      "Maintains university links and pathway collaboration across institutions and programme partners.",
    responsibilities: [
      "Develop and maintain academic partnership relationships",
      "Coordinate programme expectations between institutions",
      "Support pathway alignment and communications planning",
      "Strengthen external collaboration for student opportunities"
    ],
    support:
      "This office keeps institutional relationships active and coordinated so students benefit from stable pathway planning and well-managed partner communication.",
    imageAlt: "Partnership office visual"
  },
  {
    key: "programme",
    title: "Programme Management",
    summary:
      "Oversees academic operations, scheduling, and programme delivery standards across learning pathways.",
    responsibilities: [
      "Coordinate programme calendars and delivery logistics",
      "Align curriculum planning with pathway objectives",
      "Support faculty scheduling and academic administration",
      "Maintain consistency in the student learning experience"
    ],
    support:
      "Programme Management keeps the academic structure running smoothly so students encounter a clear, well-organised learning environment from start to finish.",
    imageAlt: "Programme management visual"
  },
  {
    key: "wellbeing",
    title: "Student Wellbeing",
    summary:
      "Provides pastoral support and practical guidance that contribute to student confidence, adjustment, and day-to-day wellbeing.",
    responsibilities: [
      "Offer pastoral guidance during transition and adaptation",
      "Help identify practical support needs early",
      "Encourage positive student engagement and confidence",
      "Coordinate referrals when additional support is needed"
    ],
    support:
      "The Wellbeing team helps students feel supported beyond academics, especially during moments of change, uncertainty, or personal adjustment.",
    imageAlt: "Student wellbeing visual"
  }
];

const accordionRoot = document.getElementById("team-accordion");

if (accordionRoot) {
  teamContent.forEach((team, index) => {
    const item = document.createElement("section");
    item.className = "accordion-item";

    const button = document.createElement("button");
    button.className = "accordion-header";
    button.type = "button";
    button.dataset.team = team.key;
    button.setAttribute("aria-expanded", "false");
    button.textContent = team.title;

    const panel = document.createElement("div");
    panel.className = "accordion-panel";
    panel.hidden = true;
    panel.innerHTML = `
      <div class="accordion-media">
        <img src="./assets/images/campus-hero.svg" alt="${team.imageAlt}" />
      </div>
      <div class="accordion-copy">
        <p class="detail-kicker">Team Profile</p>
        <h2>${team.title}</h2>
        <p class="detail-summary">${team.summary}</p>
        <div class="detail-grid">
          <article>
            <h3>Primary responsibilities</h3>
            <ul>${team.responsibilities.map((itemText) => `<li>${itemText}</li>`).join("")}</ul>
          </article>
          <article>
            <h3>How they support students</h3>
            <p>${team.support}</p>
          </article>
        </div>
      </div>
    `;

    button.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      const allItems = accordionRoot.querySelectorAll(".accordion-item");

      allItems.forEach((accordionItem) => {
        accordionItem.classList.remove("open");
        const accordionButton = accordionItem.querySelector(".accordion-header");
        const accordionPanel = accordionItem.querySelector(".accordion-panel");
        if (accordionButton) {
          accordionButton.setAttribute("aria-expanded", "false");
        }
        if (accordionPanel) {
          accordionPanel.hidden = true;
        }
      });

      if (!isOpen) {
        item.classList.add("open");
        button.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });

    item.appendChild(button);
    item.appendChild(panel);
    accordionRoot.appendChild(item);
  });
}
