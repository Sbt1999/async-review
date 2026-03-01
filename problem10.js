const users = [
  { id: 1, name: "John", orders: [100, 200] },
  { id: 2, name: "Jane", orders: [300] },
  { id: 3, name: "Mark", orders: [] },
];
// Find total order value per user.
const ordersPerUser = users.reduce((obj,user) => {
    const username = user.name;
    const orders = user.orders;
    let sum = orders.reduce((sum,cur) => sum+cur, 0);
    if(!obj[username]){
        obj[username] = 0;
    }
    obj[username] = sum;
    return obj;
},{})
console.log(ordersPerUser);
// Return user with highest total order value.
let max = 0;
let maxuser = [];
Object.entries(ordersPerUser).forEach(order => {
    if(order[1]> max){
        max = order[1];
        maxuser = [order[0]];
    }else if (order[1] === max){
        maxuser.push(order[0]);
    }
});
console.log(maxuser);
// Return users who have no orders.
const usersWithNoOrders = [];
Object.entries(ordersPerUser).forEach(order => {
    if(order[1] === 0){
        usersWithNoOrders.push(order[0]);
    }
})
console.log(usersWithNoOrders);
// Return total revenue of all users.
let totalRevenue = Object.entries(ordersPerUser).reduce((total,order) => total + order[1],0);
console.log(totalRevenue);

