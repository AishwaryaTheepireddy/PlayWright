// let a=10; //10
// let b= ++a; //11 ,11
// console.log(b++ + ++a); //11+ 12 = 23

// let a;
// console.log(a); //undefined

// if(''){
//     console.log('true');
// }else{
//     console.log('false'); //false
// }
//can we use expressions in switch case in js?
let x=10;
switch(x){
    case 5+5: //10
        console.log('ten');
        break;
    case 20/2: //10
        console.log('ten again');
        break;
    default:
        console.log('default');
}
for (let i = 0; i < 5; i++) { if (i === 3) break; } console.log(i);