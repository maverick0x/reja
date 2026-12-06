// console.log("Jack Ma maslahatlari");
// const list = [
//     "yahshi talaba boling", // 0-20
//     "togri boshliq tanlang va koproq hato qiling", // 20-30
//     "uzingizga ishlashingizni boshlang", // 30-40
//     "siz kuchli bolgan narsalarni qiling", // 40-50
//     "yoshlarga investitsiya qiling", // 50-60
//     "endi dam oling, foydasi yoq endi", // 60
// ]


// ASYNC FUNTIONS
// async function maslahatBering(a) {
//     if (typeof a !== 'number') throw new Error("insert a number");
//     else if (a <= 20) return list[0];
//     else if (a > 20 && a <= 30) return list[1];
//     else if (a > 30 && a <= 40) return list[2];
//     else if (a > 40 && a <= 50) return list[3];
//     else if (a > 50 && a <= 60) return list[4];
//     else {
//         return new Promise((resolve, reject) => {
//             // setTimeout(function() {
//             //     resolve(list[5]);
//             // }, 5000)
//             setInterval(function() {
//                 resolve(list[5]);
//             }, 1000)
//         })


//         // setTimeout(function() {
//         //     return list[5];
//         // }, 5000)
//     }
// }

// then/catch
// console.log("passed here 0");
// maslahatBering(65).then(data => {
//     console.log('javob:', data);
// }).catch(err => {
//     console.log('ERROR:', err)
// });
// console.log("passed here 1");


// async function run() {
//     let javob = await maslahatBering(65);
//     console.log(javob);
//     // javob = await maslahatBering(65);
//     // console.log(javob);
//     // javob = await maslahatBering(41);
//     // console.log(javob);
// }
// run();



// CALLBACK FUNCTIONS
// function maslahatBering(a, callback) {
//     if(typeof a !== 'number') callback("insert a number", null);
//     else if(a <= 20) callback(null, list[0]);
//     else if(a > 20 && a <= 30) callback(null, list[1]);
//     else if(a > 30 && a <= 40) callback(null, list[2]);
//     else if(a > 40 && a <= 50) callback(null, list[3]);
//     else if(a > 50 && a <= 60) callback(null, list[4]);
//     else {
//         setInterval(function() {
//             callback(null, list[5]);
//         }, 1000)
//     }
// }

// // setinterval with callback function
// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//     if(err) console.log("ERROR:", err);
//     else {
//         console.log('javob:', data);
//     }
// });
// console.log("passed here 1");





// A-TASK:
// Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.


// masalani yechimi:
// function countLetter(qty, letter) {
//     let i = 0;
//     for (const ele of letter) {
//         const a = [];
//         a.push(ele);
//         if(a.includes(qty)) {
//           i++;
//         } 
//     }
//     return i;
// }

// console.log(countLetter("e", "engineer"))



// TASK B: 

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.


// masalani yechimi:
function countDigits(numbers) {
    let count = 0;
    for (const ele of numbers) {
        const number = Number(ele);
        if(number || number === 0) {
            count++
        }
    }
    return count;
}

console.log(countDigits("ad2a54y79wet0sfgb9"));