// While Loop
// 1️⃣ Print "Playwright" 5 times
let a=1;
while(a<=5){
    console.log("playwright")
a++;
}
// // // 2️⃣ Print numbers from 1 to 10
let i=1;
while(i<=10){
    console.log(i);
    i++;
}
// 3️⃣ Print even numbers from 1 to 20
let c=1;
while(c<=20){
    if(c%2===0){
        console.log(`${c}`);
    }
    c++;
}

// // // 4️⃣ Calculate sum of first 10 natural numbers
let d=1;
let sum=0;
while(d<=10){
    sum+=d;
    d++;
}
console.log(`${sum}`)
// // // 5️⃣ Print the multiplication table of 7
let e=1;
let mult=0;
while(e<=30){
    if(mult=e*7){
        console.log(`${mult}`)
    }
    e++;
}