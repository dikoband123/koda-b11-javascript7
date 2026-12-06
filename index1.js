const nameAndDelay = [
  { name: "John", delay: 1500 },
  { name: "Ed", delay: 2000 },
  { name: "Jane", delay: 500 },
];

function wait(name, delay) {
  return new Promise(function (resolve, reject) {
    if (typeof name !== "string") {
      reject("Nama harus berupa string!");
    } else {
      setTimeout(function () {
        resolve(name);
      }, delay);
    }
  });
}

async function run() {
  for (let i = 0; i < nameAndDelay.length; i++) {
    try {
      const result = await wait(nameAndDelay[i].name, nameAndDelay[i].delay);
      console.log(result);
    } catch (reject) {
      console.log(reject);
    }
  }
}

run();
