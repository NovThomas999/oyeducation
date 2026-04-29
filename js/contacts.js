const contactContent = {
  admissions: {
    title: "Admissions Office",
    summary:
      "Contact the admissions team for programme enquiries, application guidance, and pre-enrolment support.",
    details: [
      "Email: admissions@ouyieducation.com",
      "Phone: +39 06 5555 2801",
      "Response window: Monday to Friday, 09:00 to 17:30 CET"
    ],
    support:
      "Use this channel for course questions, admissions requirements, document clarification, and early planning before formal enrolment."
  },
  "student-services": {
    title: "Student Services",
    summary:
      "Reach the student services team for housing, visa coordination, arrival logistics, and ongoing practical support.",
    details: [
      "Email: support@ouyieducation.com",
      "Phone: +39 06 5555 2809",
      "Priority support for enrolled and incoming students"
    ],
    support:
      "This is the best point of contact for day-to-day student assistance, relocation planning, and service coordination after admission."
  },
  partnerships: {
    title: "Partnerships Office",
    summary:
      "The partnerships office handles institutional collaboration, pathway discussions, and external academic coordination.",
    details: [
      "Email: partnerships@ouyieducation.com",
      "Phone: +39 06 5555 2814",
      "Appointments available by prior scheduling"
    ],
    support:
      "Use this contact for university partnership conversations, collaborative initiatives, and pathway planning between organisations."
  },
  "office-hours": {
    title: "Office Hours",
    summary:
      "General office availability for enquiries, consultation scheduling, and planned contact with academy departments.",
    details: [
      "Monday to Friday",
      "09:00 to 17:30 CET",
      "Weekend and holiday support by scheduled arrangement only"
    ],
    support:
      "This section helps families and students understand when to expect regular responses and when to schedule calls or follow-up meetings."
  },
  "arrival-support": {
    title: "Arrival Support",
    summary:
      "Arrival support assists students with transfer coordination, first-day logistics, and immediate post-arrival communication.",
    details: [
      "Email: arrival@ouyieducation.com",
      "Phone: +39 06 5555 2820",
      "Emergency updates monitored during confirmed arrival windows"
    ],
    support:
      "Use this contact when travel details are confirmed and you need support related to airport pick-up, check-in timing, or same-day arrival changes."
  }
};

const contactButtons = document.querySelectorAll("[data-contact]");
const contactTitleNode = document.getElementById("contact-title");
const contactSummaryNode = document.getElementById("contact-summary");
const contactDetailsNode = document.getElementById("contact-details-list");
const contactSupportNode = document.getElementById("contact-support-copy");

function renderContact(contactKey) {
  const contact = contactContent[contactKey];

  if (!contact || !contactTitleNode || !contactSummaryNode || !contactDetailsNode || !contactSupportNode) {
    return;
  }

  contactTitleNode.textContent = contact.title;
  contactSummaryNode.textContent = contact.summary;
  contactSupportNode.textContent = contact.support;

  contactDetailsNode.innerHTML = "";
  contact.details.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    contactDetailsNode.appendChild(li);
  });

  contactButtons.forEach((button) => {
    const isActive = button.dataset.contact === contactKey;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

contactButtons.forEach((button) => {
  button.addEventListener("click", () => {
    renderContact(button.dataset.contact);
  });
});

renderContact("admissions");
