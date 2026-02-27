login(user, (err, data) => {
  getProfile(data.id, (err, profile) => {
    getOrders(profile.id, (err, orders) => {
      processPayment(orders, (err, receipt) => {
        console.log(receipt);
      });
    });
  });
});

// Promises
function login(user){
    return new Promise((resolve,reject) => {
    resolve(user);
});
} 
function getProfile(DataId){ 
    return new Promise((resolve,reject) => {
        resolve(DataId);
    })
}
function getOrders(profileId){
    return new Promise((resolve,reject) => {
        resolve(profileId);
    })
}
function processPayment(orders){
    return new Promise((resolve,reject) => {
        resolve(orders);
    })
}

promise.resolve({username: "Sameer", data:{id: 1, }})
.then(user => login(user))
.then(data => getProfile(data.id))
.then(profile => getOrders(profile.id))
.then(orders => processPayment(orders))
.then(receipt => console.log(receipt))

// Async- Await

async function asyncFn(user){
    const data = await login(user);
    const profile = await getProfile(data.id);
    const orders = await getOrders(profile.id);
    const receipt = await processPayment(orders);
    console.log(receipt);
}