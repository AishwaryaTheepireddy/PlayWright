function summaryGenerator()
{
    let results = [{ name: "open login", status: "passed", durationMs: 400 },
        { name: "fill form", status: "failed", durationMs: 700 },
        { name: "submit", status: "skipped", durationMs: 0 }]
   
       //  Total Steps: 3 Passed: 1 Failed: 1 Skipped: 1 Total Duration: 1100ms Failed Steps: fill form
   
   let passedCount =0;
   let failedCount =0;
   let skippedCount=0;
   let totalCount=0;
   let durationMs=0;
   let failedStepName;
   for(let i=0;i<results.length;i++){
       if(results[i].status=="passed")
           passedCount++;
       else if(results[i].status==="failed"){
           failedCount++;
           failedStepName=results[i].name;
       }
           
       else if(results[i].status==="skipped")
           skippedCount++;
       else if(results[i].status==="passed"||results[i].status==="skipped"||results[i].status==="skipped");
           totalCount++;
           durationMs+=results[i].durationMs;
   }
 console.log(`Total Steps: ${totalCount} Passed: ${passedCount} Failed: ${failedCount} Skipped: ${skippedCount} Total Duration: ${durationMs}ms Failed Steps: ${failedStepName}`);
}
//Hoisting 
summaryGenerator();

