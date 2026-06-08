const phone = "5551993981995";

const messages = {
  header: "Olá! Gostaria de falar com a Felps Design sobre um site profissional.",
  "demo-hero": "Olá! Gostaria de solicitar uma demonstração do site.",
  "whatsapp-hero": "Olá! Gostaria de falar com a Felps Design sobre um site profissional.",
  portfolio: "Olá! Gostaria de conhecer mais projetos desenvolvidos pela Felps Design.",
  pricing: "Olá! Tenho interesse em contratar um site para minha empresa.",
  "demo-final": "Olá! Gostaria de solicitar um orçamento.",
  "whatsapp-final": "Olá! Gostaria de solicitar um orçamento.",
  footer: "Olá! Gostaria de falar com a Felps Design pelo WhatsApp.",
  floating: "Olá! Gostaria de solicitar um orçamento."
};

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  const key = link.getAttribute("data-whatsapp");
  const text = encodeURIComponent(messages[key] || messages.header);
  link.href = `https://wa.me/${phone}?text=${text}`;
  link.target = "_blank";
  link.rel = "noreferrer";
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
