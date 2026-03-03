// After a test suite runs, you receive an array of test results
// (strings: "pass", "fail", "skip"). 
//  Write a JavaScript program using a for loop that counts how many tests passed,
//   failed, and were skipped. Print a test report with total tests, 
//   counts, pass rate percentage, and a verdict (all passed → ready for release, 
//     ≤2 failures → review, >2 failures → block release).

//testResults = ["pass", "pass", "fail", "pass", "skip", "pass", "fail", "pass"]
// Total Tests : 8 Passed: 5 Failed: 2 Skipped: 1 Pass Rate: 62.50% 
// VERDICT: Minor failures.
//  Review before release.
const testResults = ["pass", "pass", "fail", "pass", "skip", "pass", "fail", "pass"]
let passCount=0, failCount=0,skipCount=0;
for(let i=0;i<testResults.length;i++){
    if(testResults[i]==="pass"){
        passCount++
    }
    else if(testResults[i]==="fail"){
        failCount++
    }
    else {
        skipCount++
    }
   }
   console.log(`Total Tests :${testResults.length} Passed: ${passCount} Failed: ${failCount} Skipped: ${skipCount} Pass Rate: ${(passCount/testResults.length)*100}%`)
   if(passCount===testResults.length)
    console.log("VERDICT:all passed → ready for release");
    else if(failCount<=2)
        console.log("VERDICT:Minor failures → Review before release");
    else if(failCount>2)
        console.log("VERDICT: Majority failures→ block release");