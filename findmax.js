function findMax(numberList) {
    let max = numberList[0];
    
    for(i=0; i < numberList.length; i++) {
        if(numberList[i] > max) {
           max = numberList[i];
        }
    }
    
    return "Largest Number: " + max;
}


let list = findMax([1,2,3,4,5,6,7,8,9,10]);
console.log(list);
