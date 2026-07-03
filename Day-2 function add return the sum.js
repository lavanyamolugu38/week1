function findLargest(arr) {
  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }

  return largest;
}

// Example array
let numbers = [10, 45, 3, 99, 27];

// Call function and print result
console.log(findLargest(numbers));