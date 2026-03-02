function login(user, callback){
    setTimeout(() => {
        if(!user.username){
            return callback("Invalid user", null);
        }
        console.log("Login successfull");
        callback(null, {id: 1, username: user.username});
    }, 1000);
}
function getProfile(userId, callback){
    setTimeout(() => {
        if(!userId){
            return callback("User Id not found", null);
        }
        console.log("Profile fetched");
        callback(null, {id: userId, name: "Sameer"})
    },1000);
}
function getOrders(profileId, callback){
    setTimeout(() => {
        if(!profileId){
            return callback("Profile Id not found", null);
        }
        console.log("Orders fetched");
        callback(null, ["order 1", "order 2"]);
    },1000);
}
function processPayment(orders, callback){
    setTimeout(() => {
        if(!orders.length){
            return callback("No orders found", null);
        }
        console.log("Payment processed");
        callback(null, {status: "Success", amount: 2000});
    }, 1000);
}
// Callbacks
function callbackVersion(user){
    login(user, (err, data) => {
        if (err) return console.error(err);
        getProfile(data.id, (err, profile) => {
            if (err) return console.error(err);
            getOrders(profile.id, (err, orders) => {
                if (err) return console.error(err);
                processPayment(orders, (err, receipt) => {
                    if (err) return console.error(err);
                    console.log(receipt);
                });
            });
        });
    });
}
// Promisification
function loginPromise(user){
    return new Promise((resolve, reject) => {
        login(user, (err, data) => {
            if(err) return reject(err);
            resolve(data); 
        })
    })
}
function getProfilePromise(id){
    return new Promise((resolve, reject) => {
        getProfile(id, (err, profile) => {
            if(err) return reject(err);
            resolve(profile);
        })
    })
}
function getOrdersPromise(id){
    return new Promise((resolve, reject) => {
        getOrders(id, (err, orders) => {
            if (err) return reject(err);
            resolve(orders);
        })
    })
}
function processPaymentPromise(orders){
    return new Promise((resolve, reject) => {
        processPayment(orders, (err, receipt) => {
            if(err) return reject(err);
            resolve(receipt);
        })
    })
}
// Promise chain
function promiseVersion(user){
    loginPromise(user)
    .then(data => getProfilePromise(data.id))
    .then(profile => getOrdersPromise(profile.id))
    .then(orders => processPaymentPromise(orders))
    .then(receipt => console.log(receipt))
    .catch(err => console.log(err))
}
// Async await version
async function asyncAwaitVersion(user) {
    try {
        const data = await loginPromise(user);
        const profile = await getProfilePromise(data.id);
        const orders = await getOrdersPromise(profile.id);
        const reciept = await processPaymentPromise(orders);
        console.log(reciept);
    } catch (err) {
        console.error(err);
    }
}

// Running
const user = {username: "Sameer"};
callbackVersion(user);
promiseVersion(user);
asyncAwaitVersion(user);