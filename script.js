const buttons = document.querySelectorAll(".coffee-card button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    alert("Coffee added to cart!");
  });
});