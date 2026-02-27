function delayedMultiply(a, b, delay){
    return new Promise((resolve,reject) => {
        if(isNaN(a) || isNaN(b)){
            reject("Arguments are not a number")
        }else{
            setTimeout(() => {
                resolve(a*b);
            }, delay)
        }
    })
}
const promise = delayedMultiply(2,4, 1000);
promise.then(res => console.log(res));

const promise1 = delayedMultiply('a',4, 1000);
promise1.then(res => console.log(res))
.catch(err => console.log(err));