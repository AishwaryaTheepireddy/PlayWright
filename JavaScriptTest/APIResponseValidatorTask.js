let responses = [200, 201, 404, 500, 404, 200, 503];
let r2= responses.every(s => s>200 && s< 299)
console.log(r2);


responses.sort((a,b) => a-b)
console.log(responses[0]);

let responseTimes = [320, 85, 1200, 450, 99];
let sorted = responseTimes.sort();
console.log("Fastest:", sorted[0]);

let sorted1 = responseTimes.sort((a,b)=>a-b);
console.log("fastest:", sorted1[0])

let suite1 = [{ name: "login", status: "pass" }];
let suite2 = [...suite1];
console.log(suite2)
suite2[0].status = "fail";
console.log("suite2 is :",suite2)
console.log("suite1 is",suite1)
console.log(suite1[0].status);

let responses3 = [200, 201, 404, 500, 404, 200, 503];
let uniquearray=[];
let i= responses3[0];
for(let j=0;j<responses3.length;j++){
    if(responses3[j]!=responses3[i])
        continue;
    else
    uniquearray.push(responses3[j]);
}
console.log("unique:",uniquearray);

let responses4 = [200, 201, 404, 500, 404, 200, 503];

let uniqueCodes = [...new Set(responses4)];

console.log(uniqueCodes);
// Output: [200, 201, 404, 500, 503]