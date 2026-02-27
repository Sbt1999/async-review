console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve()
  .then(() => {
    console.log("C");
  })
  .then(() => {
    console.log("D");
  });

setTimeout(() => {
  console.log("E");
}, 0);

console.log("F");

// Output: A F C D B E 