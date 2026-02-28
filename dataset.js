const data = {
  users: [
    {
      id: 1,
      profile: {
        name: "John",
        address: {
          city: "Hyderabad",
          pincode: 500001
        }
      }
    },
    {
      id: 2,
      profile: {
        name: "Jane",
        address: {
          city: "Bangalore",
          pincode: 560001
        }
      }
    }
  ]
};
// Extract all cities
const cities = [];
data.users.forEach(user => {
    const city = user.profile.address.city
    cities.push(city);
});
console.log(cities);

//Convert into
const obj = {};
data.users.forEach(user => {
    const city = user.profile.address.city;
    if(!obj[city]){
        obj[city]=[];
    }
    obj[city].push(user.profile.name);
});
console.log(obj);

// getUserByCity(city)
function getUserByCity(city){
    return obj?.[city] ?? [];   
}
const users = getUserByCity('Bangalore');
console.log(users);

// Make function safe using optional chaining

function getUserByCitySafe(city){
    return data?.users?.filter(user => user?.profile?.address?.city === city)?.map(user => user?.profile?.name) ?? [];
}
const citizens = getUserByCitySafe('Hyderabad');
console.log(citizens);