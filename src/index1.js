function amountChangeHandler() {
  document.getElementById("textAmount").value = document.getElementById("rangeAmount").value;
}
function yearTextChangeHandler() {
  document.getElementById("textYear").value = document.getElementById("rangeYear").value;
}
function rateChangeHandler() {
  document.getElementById("textRate").value = document.getElementById("rangeRate").value;
}

function amountChangeHandler() {
  document.getElementById("rangeAmount").value = document.getElementById("textAmount").value;
}
function yearTextChangeHandler() {
  document.getElementById("rangeYear").value = document.getElementById("textYear").value;
}
function rateChangeHandler() {
  document.getElementById("rangeRate").value = document.getElementById("textRate").value;
}

function calculateHandler() {
  var p = document.getElementById("textAmount").value;
  var n = document.getElementById("textYear").value * 12;
  var r = document.getElementById("textRate").value / 12;

  var emi = (p * r * Math.pow(1 + r, n)) / Math.pow(1 + r, n) - 1;
  // var emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  console.log("emi=>", emi);
  document.getElementById("result").innerHTML =
    `Your Monthly EMI will be <span class="type-primary"> &#8377; ${Math.round(emi)}<span> for ₹ ${p} in ${n / 12} years`;
}
