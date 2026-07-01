const form = document.querySelector("form");

const product = document.getElementById("product");

const quantity = document.getElementById("quantity");

const delivery_date = document.getElementById("delivery_date");

const name = document.getElementById("name");

const email = document.getElementById("email");

const phone = document.getElementById("phone");

const checkbox = document.getElementById("check");

function showError(inputElement, message) {
  const parentDiv = inputElement.parentElement;
  const errorMes = document.createElement("p");
  errorMes.textContent = message;
  errorMes.style.color = "red";
  errorMes.style.fontSize = "15px";
  errorMes.style.marginTop = "5px";
  errorMes.style.marginBottom = "5px";
  errorMes.className = "error-text";
  parentDiv.appendChild(errorMes);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const oldErrors = document.querySelectorAll(".error-text");
  oldErrors.forEach(function (error) {
    error.remove();
  });
  let hasError = false;

  if (product.value === "") {
    showError(product, "Mehsul secin!");
    hasError = true;
    console.log("Məhsul seçin!");
    return;
  }

  if (quantity.value === "") {
    showError(quantity, "Say daxil edin!");
    hasError = true;
    console.log("Say daxil edin!");
    return;
  }
  if (isNaN(quantity.value) || quantity.value === "0") {
    showError(quantity, "Düzgün say daxil edin!");
    hasError = true;
    console.log("Düzgün say daxil edin!");
    return;
  }
  if (delivery_date.value === "") {
    showError(delivery_date, "Catdirilma tarixi seçin!");
    hasError = true;
    console.log("Catdirilma tarixi seçin!");
    return;
  }
  const checkedTime = document.querySelector('input[name="time"]:checked');
  if (!checkedTime) {
    const firstCheckbox = document.querySelector('input[name="time"]');
    showError(firstCheckbox, "Catdirilma vaxtini seçin!");
    hasError = true;
    console.log("Catdirilma vaxtini seçin!");
    return;
  }

  if (name.value === "") {
    showError(name, "Adinizi daxil edin!");
    hasError = true;
    console.log("Adinizi daxil edin!");
    return;
  }
  if (email.value === "") {
    showError(email, "Emailinizi daxil edin!");
    hasError = true;
    console.log("Emailinizi daxil edin!");
    return;
  }
  if (phone.value === "") {
    showError(phone, "Nomrenizi daxil edin!");
    hasError = true;
    console.log("Nomrenizi daxil edin!");
    return;
  }
  if (!/^\d{10}$/.test(phone.value)) {
    showError(phone, "Nomrenizi duzgun daxil edin!");
    hasError = true;
    console.log("Nomrenizi duzgun daxil edin!");
    return;
  }

  if (!checkbox.checked) {
    showError(
      checkbox,
      "Sifarişi tamamlamaq üçün şərtləri qəbul etməlisiniz!!",
    );
    hasError = true;
    console.log("Sifarişi tamamlamaq üçün şərtləri qəbul etməlisiniz!");
    return;
  }
  if (!hasError) {
    console.log("Sifarişiniz qebul olundu!");
    alert("Sifarişiniz qebul olundu!");
    return;
  }
});
