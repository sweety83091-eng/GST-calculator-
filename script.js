const amountInput = document.querySelector("#amount");
const rateSelect = document.querySelector("#gst-rate");
const segments = document.querySelectorAll(".segment");

const baseAmount = document.querySelector("#base-amount");
const cgstAmount = document.querySelector("#cgst");
const sgstAmount = document.querySelector("#sgst");
const totalAmount = document.querySelector("#total");
const cgstRate = document.querySelector("#cgst-rate");
const sgstRate = document.querySelector("#sgst-rate");
const baseLabel = document.querySelector("#base-label");
const totalLabel = document.querySelector("#total-label");

let amountMode = "exclusive";

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

function calculate() {
  const enteredAmount = Math.max(Number(amountInput.value) || 0, 0);
  const gstPercent = Number(rateSelect.value);
  const gstRate = gstPercent / 100;
  let base;
  let gst;
  let total;

  if (amountMode === "inclusive") {
    total = enteredAmount;
    base = enteredAmount / (1 + gstRate);
    gst = total - base;
  } else {
    base = enteredAmount;
    gst = base * gstRate;
    total = base + gst;
  }

  const splitRate = gstPercent / 2;
  const splitTax = gst / 2;

  baseAmount.textContent = money(base);
  cgstAmount.textContent = money(splitTax);
  sgstAmount.textContent = money(splitTax);
  totalAmount.textContent = money(total);
  cgstRate.textContent = `(${splitRate}%)`;
  sgstRate.textContent = `(${splitRate}%)`;
  baseLabel.textContent = amountMode === "inclusive" ? "Taxable amount" : "Base amount";
  totalLabel.textContent = amountMode === "inclusive" ? "Original amount" : "Total amount";
}

segments.forEach((segment) => {
  segment.addEventListener("click", () => {
    segments.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-checked", "false");
    });
    segment.classList.add("active");
    segment.setAttribute("aria-checked", "true");
    amountMode = segment.dataset.mode;
    calculate();
  });
});

amountInput.addEventListener("input", calculate);
rateSelect.addEventListener("change", calculate);
calculate();
