// Linear Search Implementation;
function linearSearch(arr, el) {
  console.log(arr);
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === el) {
      console.log(`Found ${el} at index ${i}`);
      break;
    }
  }
  console.log(`${el} not found in array`);
}

linearSearch([10, 15, 20, 25, 30], 25);

// Linear search first occurence;
function linearSearchFirstOccurrence(arr, el) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === el) {
      return i;
    }
  }
  return -1;
}

console.log(linearSearchFirstOccurrence([5, 10, 15, 10, 20], 10)); // Output: 1

// Linear search last occurence;
function linearSearchLastOccurrence(arr, el) {
  let lastindex = -1;
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] === el) {
      lastindex = i;
    }
  }
  return lastindex;
}

console.log(linearSearchLastOccurrence([5, 10, 15, 10, 20], 10)); // Output: 3

// Linear search count;
function linearSearchCount(arr, el) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === el) {
      count++;
    }
  }
  return { count };
}
console.log(linearSearchCount([5, 10, 15, 10, 20, 10], 10)); // Output: { count: 3 }

// found indexes of all occurences;
function linearSearchAllIndexes(arr, el) {
  const indexes = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === el) {
      indexes.push(i);
    }
  }
  return indexes;
}
console.log(linearSearchAllIndexes([5, 10, 15, 10, 20, 10], 10));

//  Linear search in array of objects;
function linearSearchObject(arr, searchId) {
  const indexes = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].id === searchId) {
      return arr[i];
    }
  }
  return null;
}
console.log(
  linearSearchObject(
    [
      { id: 1, name: "A" },
      { id: 2, name: "B" },
      { id: 3, name: "C" },
    ],
    2
  )
);
