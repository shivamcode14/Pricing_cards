const billingButtons = {
  monthly: document.querySelector("#monthly"),
  yearly: document.querySelector("#yearly"),
};
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const unitCaptions = document.querySelectorAll(".unit-caption");
const billingNote = document.querySelector("#billing-note");

function setBillingPeriod(period) {
  prices.forEach((price) => {
    price.textContent = price.dataset[period];
  });

  units.forEach((unit) => {
    unit.textContent = period === "monthly" ? "month" : "year";
  });

  unitCaptions.forEach((caption) => {
    caption.textContent = period === "monthly" ? "billed monthly" : "billed yearly";
  });

  Object.entries(billingButtons).forEach(([key, button]) => {
    const isActive = key === period;
    button.setAttribute("aria-pressed", String(isActive));
    button.classList.toggle("is-active", isActive);
  });

  billingNote.textContent =
    period === "monthly"
      ? "Billed monthly. Change plans whenever you like."
      : "Billed once a year. Save 20% on every plan.";
}

billingButtons.monthly.addEventListener("click", () => setBillingPeriod("monthly"));
billingButtons.yearly.addEventListener("click", () => setBillingPeriod("yearly"));
