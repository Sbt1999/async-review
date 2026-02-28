function withTimeout(promise, timeoutMs){
    let timeoutHandle;
    const timeoutPromise = new Promise((resolve, reject) => {
        timeoutHandle = setTimeout(() => reject('Timeout'), timeoutMs);
    })
    return Promise.race([promise,timeoutPromise]).finally(() => {
        clearTimeout(timeoutHandle);
    })
}
// Promise resolves before timeout
const fastPromise = new Promise((resolve, reject) => {
    setTimeout(() => resolve('Fast result'), 100);
})
withTimeout(fastPromise,500)
.then((result) => console.log("Case 1: ", result))
.catch(err => console.log(err));
// Timeout occurs first
const slowPromise = new Promise((resolve, reject) => {
    setTimeout(() => resolve('Slow result'),300);
})
withTimeout(slowPromise,200)
.then((result) => console.log("Case2:", result))
.catch(err => console.log("Case 2: ",err));