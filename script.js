const form = document.getElementById("donationForm");
const tableBody = document.querySelector("#donationTable tbody");
const message = document.getElementById("message");

let donations = [];

// Load stored donations
window.onload = function () {
  const stored = JSON.parse(localStorage.getItem("donations")) || [];
  donations = stored;
  updateDonationTable();
};

// Add donation
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const donorId = document.getElementById("donorId").value.trim();
  const receiverId = document.getElementById("receiverId").value.trim();
  const foodItem = document.getElementById("foodItem").value.trim();
  const quantity = document.getElementById("quantity").value.trim();

  if (!donorId || !receiverId || !foodItem || !quantity) {
    message.innerHTML = "<p style='color:red;'>❌ Please fill all fields!</p>";
    return;
  }

  const donation = { donorId, receiverId, foodItem, quantity };
  donations.push(donation);

  localStorage.setItem("donations", JSON.stringify(donations));
  updateDonationTable();

  message.innerHTML = "<p style='color:green;'>✅ Donation added successfully!</p>";
  form.reset();
});

function updateDonationTable() {
  tableBody.innerHTML = "";
  donations.forEach((donation) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${donation.donorId}</td>
      <td>${donation.receiverId}</td>
      <td>${donation.foodItem}</td>
      <td>${donation.quantity}</td>
    `;
    tableBody.appendChild(row);
  });
}
