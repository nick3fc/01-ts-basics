console.log("task-6");

function getFirstElement<T>(arr: T[]): T {
  console.log(arr[0]);
  return arr[0];
}

getFirstElement<number>([1, 2, 3]); // 1
getFirstElement<string>(["a", "b", "c"]); // "a"
getFirstElement<boolean>([true, false, true]); // true

console.log("--------------------");
