const withdrawals = [
  "Rahul withdrew ₹250",
  "Sana withdrew ₹120",
  "Imran withdrew ₹500",
  "Karan withdrew ₹300",
  "Ravi withdrew ₹100",
  "Amit withdrew ₹450",
  "Neha withdrew ₹220",
  "Arjun withdrew ₹350",
  "Meena withdrew ₹270",
  "Vikas withdrew ₹600",
  "Pooja withdrew ₹310",
  "Zara withdrew ₹410",
  "Mohit withdrew ₹150",
  "Iqbal withdrew ₹550",
  "Rani withdrew ₹200",
  "Kabir withdrew ₹700",
  "Ali withdrew ₹330",
  "Nisha withdrew ₹420",
  "Deepak withdrew ₹180",
  "Simran withdrew ₹240",
  "Farhan withdrew ₹510",
  "Priya withdrew ₹370",
  "Raj withdrew ₹160",
  "Ayesha withdrew ₹480",
  "Sunil withdrew ₹260",
  "Geeta withdrew ₹530",
  "Kavya withdrew ₹210",
  "Sameer withdrew ₹610",
  "Monika withdrew ₹290",
  "Aditya withdrew ₹390",
  "Shiv withdrew ₹340",
  "Mehul withdrew ₹280",
  "Reena withdrew ₹460",
  "Tara withdrew ₹320",
  "Anil withdrew ₹700",
  "Isha withdrew ₹150",
  "Arif withdrew ₹230",
  "Komal withdrew ₹520",
  "Nitin withdrew ₹410",
  "Saba withdrew ₹300"
];

let index = 0;
function showWithdrawals() {
  document.getElementById("withdrawalBox").innerText = withdrawals[index];
  index = (index + 1) % withdrawals.length;
}
setInterval(showWithdrawals, 10000);
showWithdrawals();

function submitRefund() {
  const utr = document.getElementById("utr").value.trim();
  const reason = document.getElementById("reason").value.trim();
  if(utr === "") {
    alert("Please enter UTR Number");
    return;
  }
  document.getElementById("refundResult").innerText = "Refund Request Submitted ✅\nUTR: " + utr;
}

function showPopup() {
  document.getElementById("popup").style.display = "flex";
}
function closePopup() {
  document.getElementById("popup").style.display = "none";
}
