

// let productPrice = 3  > 22 ? "chon" : "kichine"

//  console.log( productPrice);
//  console.log( typeof productPrice);

//  loop
// const users = ["Ainazik","Aielita","Nurgen","Akjol"]
// const users2 = []
// for( let index = 0; index < users.length;index++){
// // console.log( " Salam " + users[index]);
// if ( users[index].length > 5) {
// users2.push(users[index])
// }
// }

// console.log(users2);
// const users = ["Ainazik","Aielita","Nurgen","Akjol"]
// for (const element of users) {
    
    
// }

const btn = document.querySelector("button")
const span = document.querySelector("span")
let isDark = false

const link = document.querySelector("link")

btn.onclick = function () {
    isDark = !isDark
    if (isDark === true) {
        span.innerText = "blue"
        link.href = "./dark.css"
        document.body.style.backgroundColor = "red"
    } else {
        span.innerText = "red"
        link.href = "./light.css"
        document.body.style.backgroundColor = "blue"
    }
}