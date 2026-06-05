//Mini Console System Inside The Application

export function createLogger() {

  const logs = [];

  return {

    log(...args) {

      logs.push(

        args
          .map(arg => {

            if (typeof arg === "object") {
              return JSON.stringify(arg);
            }

            return String(arg);

          })
          .join(" ")

      );

    },

    getLogs() {
      return logs.join("\n");
    }

  };

}