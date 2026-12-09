// search_sort.js: classic searching and sorting, written by hand
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;
  return -1;
}
function binarySearch(sorted, target) {
  let lo = 0, hi = sorted.length - 1, steps = 0;
  while (lo <= hi) {
    steps++;
    const mid = (lo + hi) >> 1;               // middle index
    if (sorted[mid] === target) return { index: mid, steps };
    if (sorted[mid] < target) lo = mid + 1; else hi = mid - 1;
  }
  return { index: -1, steps };
}
function insertionSort(input) {
  const a = [...input];                       // do not change input
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }
    a[j + 1] = key;
  }
  return a;
}
const data = [42, 7, 19, 88, 3, 56, 23];
console.log("linear search 88:", linearSearch(data, 88));
const sorted = insertionSort(data);
console.log("insertion sort:", sorted.join(" "));
console.log("original      :", data.join(" "));
const big = Array.from({ length: 1_000_000 }, (_, i) => i * 2);
console.log("binary search in 1,000,000 items:",
            binarySearch(big, 777_776));
