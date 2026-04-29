const serviceContent = {
  application: {
    title: "University Application",
    summary:
      "Strategic guidance for shortlist development, application documents, and submission planning across institutional requirements.",
    support: [
      "University and programme matching based on academic goals",
      "Personal statement and document checklist review",
      "Deadline tracking with submission readiness support",
      "Communication assistance for institution follow-up"
    ],
    timeline:
      "Students typically begin 4 to 8 months before intake, allowing time for document collection, university review, and offer management."
  },
  visa: {
    title: "Visa Application",
    summary:
      "Clear pre-departure advising focused on documentation accuracy, embassy preparation, and timing across visa stages.",
    support: [
      "Required document checklist aligned with study visa needs",
      "Financial evidence and travel preparation guidance",
      "Appointment planning and interview readiness support",
      "Ongoing review of key submission milestones"
    ],
    timeline:
      "Visa preparation usually starts immediately after admission confirmation, with intensive support in the final 6 to 10 weeks before departure."
  },
  accommodation: {
    title: "Accommodation",
    summary:
      "Housing guidance that balances budget, travel convenience, safety, and arrival timing for new students.",
    support: [
      "Accommodation type comparison for residence and private options",
      "Budget planning and neighbourhood orientation",
      "Booking coordination and move-in documentation support",
      "Arrival readiness guidance for utilities and essentials"
    ],
    timeline:
      "Most students confirm housing 6 to 12 weeks before arrival so there is enough time for deposits, contracts, and travel planning."
  },
  permit: {
    title: "Resident Permit",
    summary:
      "Administrative support for post-arrival compliance, appointment preparation, and local registration requirements.",
    support: [
      "Resident permit process explanation and checklist planning",
      "Support with required copies, forms, and booking preparation",
      "Guidance on local timelines after arrival",
      "Follow-up support for renewal or status questions"
    ],
    timeline:
      "Support begins before arrival and continues during the first weeks on campus when local registration deadlines are most important."
  },
  pickup: {
    title: "Pick-Up Services",
    summary:
      "Arrival coordination for students who need structured airport transfer and first-day orientation support.",
    support: [
      "Airport transfer scheduling based on flight arrival time",
      "Emergency contact coordination for travel changes",
      "Arrival day support for check-in and local orientation",
      "Practical guidance for SIM, transport, and essentials"
    ],
    timeline:
      "Pick-up bookings are generally finalised 1 to 2 weeks before travel once flight details and accommodation check-in windows are confirmed."
  }
};

const tabButtons = document.querySelectorAll(".service-tab");
const titleNode = document.getElementById("service-title");
const summaryNode = document.getElementById("service-summary");
const supportListNode = document.getElementById("service-support-list");
const timelineNode = document.getElementById("service-timeline");

function renderService(serviceKey) {
  const service = serviceContent[serviceKey];

  if (!service || !titleNode || !summaryNode || !supportListNode || !timelineNode) {
    return;
  }

  titleNode.textContent = service.title;
  summaryNode.textContent = service.summary;
  timelineNode.textContent = service.timeline;

  supportListNode.innerHTML = "";
  service.support.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    supportListNode.appendChild(li);
  });

  tabButtons.forEach((button) => {
    const isActive = button.dataset.service === serviceKey;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    renderService(button.dataset.service);
  });
});

renderService("application");
