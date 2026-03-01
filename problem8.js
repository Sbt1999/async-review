function runWithLimit(tasks, limit){
    return new Promise((resolve, reject) => {
        const results = [];
        let running = 0;
        let completed = 0;
        let index = 0;
        let hasError = false;
        function runNext(){
            if(completed === tasks.length){
                return resolve(results);
            }
            while (running<limit && index<tasks.length){
                const currentIndex = index;
                const task = tasks[index++];
                running++;
                task().then((value) => {
                    results[currentIndex] = value;
                    running--;
                    completed++;
                    runNext();
                }).catch((err) => {
                    if(!hasError){
                        hasError = true;
                        reject(err);
                    }
                })
            }
        }
        runNext();
    })
}
const tasks = [
  () => new Promise(res => setTimeout(() => res(1), 1000)),
  () => new Promise(res => setTimeout(() => res(2), 1000)),
  () => new Promise(res => setTimeout(() => res(3), 1000)),
  () => new Promise(res => setTimeout(() => res(4), 1000)),
];
runWithLimit(tasks,2).then(results => console.log(results)).catch(err => console.log(err));