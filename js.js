document.addEventListener("DOMContentLoaded", () => {
  let count = 0;
  const counter = document.getElementById("counter");
  const button  = document.getElementById("addBtn");

  button.addEventListener("click", () => {
    count += 1;
    counter.textContent = count;
  });
});