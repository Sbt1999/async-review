const fetchUsers = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Users fetched");
    }, 1000);
});
const fetchOrders = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Orders fetched");
    }, 2000);
});

const fetchPayments = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject("Payment failed");
    }, 1500);
});

const fetchInvoices = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Invoices fetched");
    }, 3000);
});
// Promise.all - It resolves only if all the promises gets resolve, rejects if any of them gets rejected
Promise.all([fetchUsers,fetchOrders,fetchPayments,fetchInvoices])
.then(data => console.log(data))
.catch(err => console.log(err));
// Promise.reject - It returns an array with status and value for fulfilled and status and reason for rejected
Promise.allSettled([fetchUsers,fetchOrders,fetchPayments,fetchInvoices])
.then(results => results.filter(result => result.status === 'fulfilled'))
.then(data => console.log(data))
.catch(err => console.log(err));
// Promise.race - It returns the first promise that gets settled
Promise.race([fetchUsers,fetchOrders,fetchPayments,fetchInvoices])
.then(data => console.log(data))
.catch(err => console.log(data));
// Promise.any - It get resolved if any of the promise gets resolved and gives us the result of that promise
Promise.any([fetchUsers,fetchOrders,fetchPayments,fetchInvoices])
.then(data => console.log(data))
.catch(err => console.log(err));