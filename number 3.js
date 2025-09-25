function arrayOperations(arr) {
  if(arr.length < 4) return "Array must have at least 4 elements";

  let sumFirstFourth = arr[0] + arr[3];
  let productFirstSecond = arr[0] * arr[1];

  return {
    sumFirstFourth: sumFirstFourth,
    productFirstSecond: productFirstSecond
  };
}

let numbers = [2, 3, 5, 7];
let result = arrayOperations(numbers);
console.log(result);