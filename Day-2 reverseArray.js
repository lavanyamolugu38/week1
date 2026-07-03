function reverseArray(arr) {
  let reversed = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }

  return reversed;
}

let numbers = [10, 20, 30, 40, 50];

console.log(reverseArray(numbers));