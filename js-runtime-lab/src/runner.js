import { createLogger } from "./logger.js";

export async function runExperiment(code) {

  const logger = createLogger();

  const originalLog = console.log;

  console.log = (...args) => {
    logger.log(...args);
  };

  const startTime = Date.now();
  try {

    const asyncWrapper = `
      (async () => {

        ${code}

      })()
    `;
    await eval(asyncWrapper); // run the experiments code

    await new Promise(resolve =>
      setTimeout(resolve, 1300)
    );

    const endTime = Date.now();

    return {
      success: true,
      output: logger.getLogs(),
      startedAt: startTime,
      completedAt: endTime,
      duration: endTime - startTime
    };

  } catch (error) {

    const endTime = Date.now();

    return {
      success: false,
      output: `${error.name}: ${error.message}`,
      startedAt: startTime,
      completedAt: endTime,
      duration: endTime - startTime
    };

  } finally {

    console.log = originalLog;

  }

}