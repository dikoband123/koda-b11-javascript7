const nameAndDelay = [
  { name: "John", delay: 1500 },
  { name: "Ed", delay: 2000 },
  { name: "Jane", delay: 500 },
];

function wait(name, delay) {
  return new Promise(function (resolve, reject) {
    if (typeof name !== "string") {
      reject("Nama harus berupa string!");
    }

    setTimeout(function () {
      resolve(name);
    }, delay);
  });
}

for (let i = 0; i < nameAndDelay.length; i++) {
  wait(nameAndDelay[i].name, nameAndDelay[i].delay).then(function (resolve) {
      console.log(resolve);
    }).catch(function (reject) {
      console.log(reject);
    });
}
