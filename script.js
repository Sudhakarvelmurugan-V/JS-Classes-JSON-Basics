// 13.1

// 1.

// class User {
//     constructor(userName, mobileNum, age) {
//         this.userName = userName;
//         this.mobileNum = mobileNum;
//         this.age = age;
//     }
// }

// const User1 = new User("Bala", "2435465768", 23);
// const User2 = new User("Sam", "8967453630", 71);
// const User3 = new User("Rahul", "9087675889", 20);

// const users = [User1, User2, User3];

// for (let i = 0; i < 3; i++) {
//     console.log(users[i]);
    
// }

// 2.

// class User {
//     constructor(Username, Mobile, Age) {
//         this.Username = Username;
//         this.Mobile = Mobile;
//         this.Age = Age;
//     }
//     getUserDetails() {
//         return `Username: ${this.Username},
// Mobile: ${this.Mobile}, 
// Age: ${this.Age}`;
        
//     }
// }

// const Users = new User("Alice", "9876543210", 25);

// console.log(Users.getUserDetails());

// 2.1

// class User {
//     constructor(Username, Mobile, Age) {
//         this.Username = Username;
//         this.Mobile = Mobile;
//         this.Age = Age;
//     }
    
//     isAdult() {
//         if (this.Age >= 18) {
//            return true;
//         }
//         else {
//            return false;
//         }
//     }
// }

// const Users = new User("Alice", "9876543210", 25);

// console.log(Users.isAdult());

// 3.

// class User {
//     constructor(name) {
//         this.name = name;
//     }
// }

// const user1 = new User("Alice");
// const user2 = new User("Bob");
// const user3 = new User("Charlie");

// console.log(user1);
// console.log(user2);
// console.log(user3);

// 4.

// class User {
//     constructor(name) {
//         this.name = name;
//     }
// }

// const user1 = new User("Alice");
// const user2 = new User("Bob");
// const user3 = new User("Charlie");

// const users = [user1, user2, user3];

// console.log(users);


// 5.

// class User {
//     constructor(userName, mobile, age, ) {
//         this.userName = userName;
//         this.mobile = mobile;
//         this.age = age;
//     }
// }

// const user1 = new User("Alice", "9876543210", 22);
// const user2 = new User("Bob", "90876788534", 34);
// const user3 = new User("Charlie", "8756431209", 67);

// const users = [user1, user2, user3];

// for (let i = 0; i < 3; i++) {
//     console.log("UserName:", users[i].userName);
//     console.log("Mobile:", users[i].mobile);
//     console.log("Age:", users[i].age);
        
//     const isAdult = users[i].age >= 18;
//     console.log("Adult:", isAdult);
    
// }


// 13.2

// 1.

// const jsonData = `[
//       {
//         "username": "Alice",
//         "mobileNum": "9876543210",
//         "age": 25
//   },
//       {
//         "username": "Bob",
//         "mobileNum": "9123456780",
//         "age": 30
//    },
//       {
//         "username": "Charlie",
//         "mobileNum": "9001122334",
//         "age": 17
//     }
// ]`;


// 2.

// const jsonData = `[
//       {
//         "username": "Alice",
//         "mobileNum": "9876543210",
//         "age": 25
//   },
//       {
//         "username": "Bob",
//         "mobileNum": "9123456780",
//         "age": 30
//    },
//       {
//         "username": "Charlie",
//         "mobileNum": "9001122334",
//         "age": 17
//     }
// ]`;

// const users = JSON.parse(jsonData);

// console.log(users);

// 3.

// const jsonData = `[
//       {
//         "username": "Alice",
//         "mobileNum": "9876543210",
//         "age": 25
//   },
//       {
//         "username": "Bob",
//         "mobileNum": "9123456780",
//         "age": 30
//       },
//   {
//         "username": "Charlie",
//         "mobileNum": "9001122334",
//         "age": 17
//     }
// ]`;

// const users = JSON.parse(jsonData);

// for (let user of users) {
//     console.log(`${user.username} - ${user.mobileNum} - ${user.age}`);
// }

// 4.

// const jsonData = `[
//     {
//         "username": "Alice",
//         "mobileNum": "9876543210",
//         "age": 25
//   },
//       {
//         "username": "Bob",
//         "mobileNum": "9123456780",
//         "age": 30
//   },
//       {
//         "username": "Charlie",
//         "mobileNum": "9001122334",
//         "age": 17
//     }
// ]`;

// const users = JSON.parse(jsonData);

// for (let user of users) {
//     console.log(`${user.username} - ${user.mobileNum} - ${user.age}`);
// }

// const jsonOutput = JSON.stringify(users);

// console.log(jsonOutput);