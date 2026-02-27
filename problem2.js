function runCallbacks(tasks, finalCallback){
    let results=[];
    for(let task of tasks){
        const res = task();
        results.push(res);
    }
    return finalCallback(null,results);

}
const tasks = [
  (next) => setTimeout(() => next(null, "Task1"), 1000),
  (next) => setTimeout(() => next(null, "Task2"), 500),
  (next) => setTimeout(() => next(null, "Task3"), 300),
];

runCallbacks(tasks,(err, results) => {
    if(err) throw err;
    console.log(results);
});