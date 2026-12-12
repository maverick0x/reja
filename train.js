// function countDigits(numbers) {
//     let count = 0;
//     for (const ele of numbers) {
//         const number = Number(ele);
//         if(number || number === 0) {
//             count++
//         }
//     }
//     return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb9"));


function checkContent(f_string, s_string) {
    const arr1 = f_string.split("");
    const arr2 = s_string.split("");

    if(arr1.length !== arr2.length) {
        return false;
    };

    return arr1.every(ele => {
        if(arr2.includes(ele)) {
            return true;
        } else {
            return false;
        }
    })
};

console.log(checkContent("mitgroup", "gmtiprou"));
