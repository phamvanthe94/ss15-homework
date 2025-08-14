// Bài 1: Viết một chương trình để in các ký tự trong một mảng theo thứ tự đảo ngược.
// Ví dụ, nếu một mảng chứa các ký tự [ ‘c’, ‘s’, ‘c’, ‘2’, ‘6’, ‘1’ ]
// sau khi thực hiện đảo ngược sẽ là “261csc”
// let arr = [`c`, `s`, `c`, `2`, `6`, `1`];
// let arrNew = arr.reverse().join(``);
// console.log(arrNew);

//T⭑ ---------------------------------------------------------------------------------------
// Bài 2: Viết một chương trình khai báo một mảng ký tự. In ra số “ký tự số” trong mảng.

// let arr = [`c`, `2`, `d`, `3`, `d`, ` 4`, `k`, `7`];
// let count = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] >= 0 && arr[i] <= 9) {
//     count++;
//   }
// }
// console.log(` Có ${count} ký tự số trong mảng`);

//T⭑ ---------------------------------------------------------------------------------------
// // Bài 3: Viết một chương trình để đếm số ký tự trong một chuỗi.

// let input = prompt(` Hãy nhập nội dung :`);
// let arr = input.split(``);
// console.log(` Số ký tự trong nội dung bạn nhập là ${arr.length}`);

//T⭑ ---------------------------------------------------------------------------------------
// Bài 4: Viết một chương trình nhập vào 2 chuỗi,
// sau đó kiểm tra xem hai chuỗi có giống nhau hay không.
// let input1 = prompt(` Nhập vào chuỗi ký tự 1`);
// let input2 = prompt(` Nhập vào chuỗi ký tự 2`);
// if (input1 === input2) {
//   console.log(`2 chuỗi nhập vào giống nhau!`);
// } else console.log(`2 chuỗi nhập vào khác nhau!`);

//T⭑ ---------------------------------------------------------------------------------------
// Bài 5: Viết chương trình nhập vào một mảng ký tự,
// tìm tất cả các ký tự trong mảng là (-) và thay thế các ký tự này bởi ký tự ( _ )

let input = prompt(` Hãy nhập nội dung:`);
let arr = input.split(``);
for (let i = 0; i < arr.length; i++) {
  if (arr[i] === `-`) {
    arr[i] = `_`;
  }
}
let arrNew = arr.join(``);
console.log(arrNew);
