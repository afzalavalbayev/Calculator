const a = document.querySelector(".number1");
const b = document.querySelector(".number2");
const result = document.querySelector(".resultof");
const plus = document.querySelector("#plus");
const minus = document.querySelector("#minus");
const multiple = document.querySelector("#multiple");
const divide = document.querySelector("#divide");
const residual = document.querySelector("#residual");

function getValues(num1, num2) {
  return {
    a: Number(num1.value),
    b: Number(num2.value)
  };
}

plus.addEventListener("click", () => {
  event.preventDefault();
  const values = getValues(a, b);
  result.textContent = values.a + values.b;
});
minus.addEventListener("click", () => {
 event.preventDefault();
  const values = getValues(a, b);
  result.textContent = values.a - values.b;
});
multiple.addEventListener("click", () => {
 event.preventDefault();
  const values = getValues(a, b);
  result.textContent = values.a * values.b;
});
divide.addEventListener("click", () => {
   event.preventDefault();
  const values = getValues(a, b);
  result.textContent = values.a / values.b;
});
residual.addEventListener("click", () => {
   event.preventDefault();
  const values = getValues(a, b);
  result.textContent = values.a % values.b;
});