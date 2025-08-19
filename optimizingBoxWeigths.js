function minimalHeaviestSetA(arr) {
   arr.sort((a, b) => b - a);
   
   let resolved = false;
   let extraAElements = 1;
   let result = [];
   
   while (!resolved) {
    extraAElements += 1;
    const Aelements = extraAElements;
    const Belements = arr.length - Aelements;
    
    // Checks for A elements is minimal
    if (Aelements < Belements) {
        let aArray = [];
        let bArray = [];
        
        for (let i = 0; i < Aelements; i++) aArray.push(arr[i]);
        for (let i = Aelements; i <= Belements; i++) aArray.push(arr[i]);        
        
        // Checks for intersections
        let intersection = aArray.filter(x => bArray.includes(x));
        
        if (intersection) break;
        
        // Checks for the A´s weigths to be greater
        let AWeight = 0;
        let BWeight = 0;
        
        for  (let i = 0; i < Aelements; i ++) AWeight += arr[i];
        for  (let i = Aelements; i <= arr.length - 1; i ++) BWeight += arr[i];
        
        if (AWeight < BWeight) break;
        
         //Checks for union
         const sum = arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
         
         if ((AWeight + BWeight) !== sum) break;
         
         for (let i = 0; i < Aelements; i ++) result.push(arr[i]);
         
         result.sort((a, b) => a - b);
         
         resolved = true;
    } else break;
   }
   
   return result;
}

 console.log(minimalHeaviestSetA([5, 3, 2, 4, 1, 2]));