const contactInfo = [
  { title: "Visit Our Store", details: ["CADT", "Phnom Penh"] },
  { title: "Call Us", details: ["+855 962489649", "Mon-Sat 9AM-7PM"] },
  { title: "Email Us", details: ["info@Demure.ng", "support@Demure.ng"] },
  { title: "Business Hours", details: ["Mon-Sat: 9AM-7PM", "Sunday: 12PM-5PM"] }
];

const whatsappServices = [
  { title: "WhatsApp Orders", details: ["+855 962489649", "Fast & Secure Ordering"], action: "Order Now" },
  { title: "WhatsApp Payments", details: ["+855 962489649", "Secure Payment Processing"], action: "Pay Securely" },
  { title: "Delivery Updates", details: ["+855 962489649", "Real-time Delivery Status"], action: "Track Order" }
];

const contactContainer = document.getElementById("contact-info");
contactInfo.forEach(info => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `<h4>${info.title}</h4>${info.details.map(d => `<p>${d}</p>`).join("")}`;
  contactContainer.appendChild(card);
});

const whatsappContainer = document.getElementById("whatsapp-services");
whatsappServices.forEach(service => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h4>${service.title}</h4>
    ${service.details.map(d => `<p>${d}</p>`).join("")}
    <button onclick="handleWhatsAppClick('${service.action}')">${service.action}</button>
  `;
  whatsappContainer.appendChild(card);
});

function handleWhatsAppClick(action) {
  const phoneNumber = "+855962489649";
  let message = "";
  switch(action) {
    case "Order Now":
      message = "Hello! I would like to place an order from U&I Cosmetics. Please assist me.";
      break;
    case "Pay Securely":
      message = "Hello! I need assistance with payment for my U&I Cosmetics order.";
      break;
    case "Track Order":
      message = "Hello! I would like to track my order from U&I Cosmetics.";
      break;
    default:
      message = "Hello! I have a question about U&I Cosmetics products.";
  }
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");
}

document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent! We'll get back to you within 24 hours.");
});