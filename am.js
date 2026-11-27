//array methods
//push pop shift unshift map filter 
let numbers=[1,2,3,4];

numbers.push(5)
console.log(numbers)

numbers.pop()
console.log(numbers)

numbers.unshift(0) // insert the elements at the 0th index(first position)
console.log(numbers)

numbers.shift() // remove the element at the begining
console.log(numbers)

// to multiply all the elements into 2 inside the array
//method 1:
for(let i=0;i<numbers.length;i++){
    numbers[i]=numbers[i]*2
    console.log(numbers[i])
}
console.log(numbers)
          // (OR)
//method 2:
let res=numbers.map((n)=>{
    return n*2
})
console.log(res)

// to print the odd  numbers:
// we can use a function or  method called filter
let num=[1,2,3,4,5,6,7,8,9]
let rep=num.filter((n)=>{
    return n%2==1
})
console.log(rep)

