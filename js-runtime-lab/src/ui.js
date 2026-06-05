import { runExperiment } from "./runner.js";

let correctCount = 0;
let incorrectCount = 0;

export function renderExperiments(experiments) {
  const container =
    document.getElementById("experimentContainer");

  // Safe clearing
  container.innerHTML = ""; // iam only clearing existing content, not injecting user-entered data. (Remove All Existing Child Elements)

  // while (container.firstChild) {
  // container.removeChild(
  //   container.firstChild
  // );
  // }
  experiments.forEach(exp => {
    const card =
      document.createElement("div");

    card.className = "card";

    const isEventLoop =
      exp.category === "Event Loop";

    // Category
    const category =
      document.createElement("div");

    category.className = "category";
    category.textContent =
      exp.category;

    // Title
    const title =
      document.createElement("h2");

    title.textContent =
      exp.title;

    // Code
    const codeBlock =
      document.createElement("pre");

    codeBlock.textContent =
      exp.code;

    card.append(
      category,
      title,
      codeBlock
    );

    // Event Loop Expected Output
    if (isEventLoop) {
      const expectedLabel =
        document.createElement("label");

      expectedLabel.textContent =
        "Expected Output Order";

      const expectedOutput =
        document.createElement("pre");

      expectedOutput.textContent =
        exp.expected;

      card.append(
        expectedLabel,
        expectedOutput
      );
    }

    // Predict Output Label
    const predictLabel =
      document.createElement("label");

    predictLabel.textContent =
      "Predict Output";

    // Textarea
    const textarea =
      document.createElement("textarea");

    // Button
    const button =
      document.createElement("button");

    button.textContent =
      "Run Code";

    // Output
    const output =
      document.createElement("div");

    output.className =
      "output";

    output.textContent =
      isEventLoop
        ? "Actual Output Order:\nWaiting..."
        : "Waiting...";

    // Status
    const status =
      document.createElement("div");

    status.className =
      "status";

    // Explanation
    const explanation =
      document.createElement("div");

    explanation.className =
      "explanation";

    explanation.textContent =
      exp.explanation;

    card.append(
      predictLabel,
      textarea,
      button,
      output,
      status,
      explanation
    );

    button.addEventListener(
      "click",
      async () => {
        const result =
          await runExperiment(
            exp.code
          );

        output.textContent =
          isEventLoop
            ? `Actual Output Order:\n${result.output}`
            : result.output;

        const prediction =
          textarea.value.trim();

        const actual =
          result.output.trim();

        if (
          prediction === actual
        ) {
          status.textContent =
            "Correct Prediction";

          status.className =
            "status correct";

          correctCount++;

        } else {
          status.textContent =
            "Incorrect Prediction";

          status.className =
            "status incorrect";

          incorrectCount++;
        }

        updateScoreboard();
      }
    );

    container.appendChild(card);
  });
}