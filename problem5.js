Promise.resolve("Start")
  .then((data) => {
    console.log(data);
    throw new Error("Error1");
  })
  .catch((err) => {
    console.log("Caught:", err.message);
    return "Recovered";
  })
  .then((data) => {
    console.log(data);
    throw new Error("Error2");
  })
  .then(() => {
    console.log("Will this run?");
  })
  .catch((err) => {
    console.log("Final Catch:", err.message);
  });
  // Output
//   Start
//  Caught: Error1
//  Recovered
//  Final Catch: Error2 -- If the catch block is returning something then it will be catched in next catch block