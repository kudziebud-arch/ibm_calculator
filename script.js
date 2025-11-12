document.getElementById("bmiForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const height = parseFloat(document.getElementById("height").value) / 100;
  const weight = parseFloat(document.getElementById("weight").value);
  const bmi = weight / (height * height);
  const bmiValue = bmi.toFixed(2);

  const bmiValueSpan = document.getElementById("bmiValue");
  const bmiCategory = document.getElementById("bmiCategory");

  bmiValueSpan.textContent = bmiValue;

  if (bmi < 18.5) {
    bmiCategory.textContent = "🟡 Underweight";
    bmiCategory.style.color = "#f1c40f";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    bmiCategory.textContent = "🟢 Normal weight";
    bmiCategory.style.color = "#2ecc71";
  } else if (bmi >= 25 && bmi <= 29.9) {
    bmiCategory.textContent = "🟠 Overweight";
    bmiCategory.style.color = "#e67e22";
  } else {
    bmiCategory.textContent = "🔴 Obese";
    bmiCategory.style.color = "#e74c3c";
  }
});