import { experiments } from "./experiments.js";
import { renderExperiments } from "./ui.js";

function loadCategory(category) {

  const filtered =
    experiments.filter(
      exp => exp.category === category
    );

  console.log("Category:", category);
  console.log("Found:", filtered.length);

  renderExperiments(filtered);
}

loadCategory("Hoisting");

document
  .querySelectorAll(".tab-btn")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        document
          .querySelectorAll(".tab-btn")
          .forEach(btn =>
            btn.classList.remove("active")
          );

        button.classList.add("active");

        loadCategory(
          button.dataset.category
        );

      }
    );

  });