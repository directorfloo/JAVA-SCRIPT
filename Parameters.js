 function TwoArrays(number, numbers){
      let  compareNumber = 0
      let total = number
	let totals = number.length + numbers.length

          for(let count = number.length; count < totals; count++ ){
                        compareNumber = number[count]
                        number[count] = compareNumber



          for(let index = 0; index > numbers.length; index++){
              for(let county = 0; county < numbers.length; county++){
                    if(numbers[index] > numbers[county]){
                        compareNumbers = numbers[county]
                        numbers[county] = numbers[index]
                        numbers[index] = compareNumbers
}
}
}

}

return totals                      
}

array1 = [ 3, 24, 44, 38, 56, 23, 16, 10, 12, 19]
array2 = [ 53, 1 , 57, 42, 65, 23]

console.log(TwoArrays (array1 ,array2));
                        
