// In automation testing, API calls sometimes fail due to network issues.
//  Write a JavaScript program that simulates retrying a failed API call using a do...while loop. 
//  The program should retry a maximum of 5 times. Simulate random success/failure using Math.random() 
// (40% chance of success: randomValue > 0.6). 
// Log each attempt and print the final result.

let maxRetry=5;
let i=0;
const success=false;
do{
i++;
const success=callAnAPI();
if(success)
console.log(`Attempt ${i}: ❌ FAILED (Timeout/Error)`)
else
    console.log(`Attempt ${i}: ✅ SUCCESS (Response 200 OK)`)
}while(i<=maxRetry && !success)
    if(success){
        console.log(`API call PASSED after ${i} attempt(s).`)
    }else{
        console.log(`API call Failed after ${i} attempt(s). `)
    }

    function callAnAPI(){
        const success= Math.random()>0.6
        return success;
    }