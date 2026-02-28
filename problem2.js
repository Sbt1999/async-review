function runCallbacks(tasks, finalCallback){
    let results=[];
    let index = 0;
    function next(err, result){
        if(err){
            return finalCallback(err);
        }
        if(result != undefined){
            results.push(result);
        }
        if(index >= tasks.length){
            return finalCallback(null,results);
        }
        const task = tasks[index++];
        task(next);
    }
    next();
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