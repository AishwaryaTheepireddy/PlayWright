// As a performance tester,
// you collect API response times in milliseconds. 
//  Write a JavaScript program using a while loop that analyzes an array of response 
//  times and prints a performance report with min, max, average, 
//  and how many responses breached the SLA threshold (> 500ms).
//  Use comparison operators for min/max tracking.

//  responseTimes = [120, 230, 450, 510, 180, 620], SLA_LIMIT = 500

//  Total Requests: 6 Min Response: 120ms Max Response: 620ms SLA Breaches: 2 (33.33%) 
//  Overall Status: ❌ SLA VIOLATED

const responseTimes = [120, 230, 450, 510, 180, 620]
let SLA_LIMIT = 500
let i=0;
let minNum=responseTimes[0];
let maxNum=responseTimes[0];
while(i<=responseTimes.length){
    if(responseTimes[i]<=minNum){
        minNum=responseTimes[i];
    }
    else if(responseTimes[i]>=maxNum){
        maxNum=responseTimes[i];
    }
    console.log(`Total Requests:${responseTimes.length} Min Response:${minNum}ms Max Response: ${maxNum}ms` )
    }
    