// // Bài 1: Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử.
// // Chương trình thực hiện tính và hiển thị xem có bao nhiêu số nguyên lớn hơn hoặc bằng 10.

// // Bước 1: Khởi tạo mảng rỗng
// let numberList = [];
// // Bước 2: Dùng prompt() để nhập từng phần tử từ người dùng
// for (let i = 0; i < 10; i++) {
//   let input = Number(prompt(`Hãy nhập số nguyên thứ ${i + 1} :`));
//   numberList.push(input);
// }

// // Bước 3: Dùng for hoặc filter() để đếm số >= 10
// let count = 0;
// for (let i = 0; i < numberList.length; i++) {
//   if (numberList[i] > 10) {
//     count++;
//   }
// }
// // Bước 4: In kết quả ra console
// console.log(` Có ${count} số trong dãy số nguyên bạn nhập lớn hơn hoặc bằng 10
//     `);

//T⭑ -------------------------------------------------------------------------------
// Bài 2: Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử khác nhau.
//Chương trình hiển thị ra được phần tử có giá trị lớn nhất trong mảng và vị trí của phần tử đó.

// let input = prompt(
//   ` Nhập vào mảng 10 số nguyên (Các số cách nhau bằng dấu , ) :`
// );
// let arr = input.slice(`,`);
// for (let i = 0; i < arr.length; i++) {
//   arr[i] = Number(arr[i]);
// }
// let max = arr[0];
// let maxIndex = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > max) {
//     max = arr[i];
//     maxIndex = i;
//   }
// }
// console.log(` Số lớn nhất trong mảng là :${max} có vị trí là : ${maxIndex}`);

//T⭑ -------------------------------------------------------------------------------
// Bài 3: Viết chương trình khởi tạo nhập vào một mảng số nguyên.
// Hiển hiện giá trị lớn nhất trong mảng đó và giá trị trung bình của các phần tử trong mảng.

// let input = prompt(` Nhập vào một mảng số nguyên (các số cách nhau dấu ,)`);
// let arr = input.split(`,`);
// for (let i = 0; i < arr.length; i++) {
//   arr[i] = Number(arr[i]);
// }
// let max = arr[0];
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > max) {
//     max = arr[i];
//   }
// }
// let total = 0;
// for (let i = 0; i < arr.length; i++) {
//   total = arr[i] + total;
// }
// let average = Number(total / arr.length);
// console.log(` Giá trị lớn nhất trong mảng là ${max} `);
// console.log(`Giá trị trung bình của mảng là :${average}`);

//T⭑ -------------------------------------------------------------------------------
// // Bài 4: Viết chương trình khởi tạo nhập vào một mảng số nguyên
// // và đảo ngược các phần tử trong mảng đó.

// let input = prompt(` Hãy nhập một mảng số nguyên (các số cách nhau dấu ,)`);
// let arr = input.split(`,`);
// for (let i = 0; i < arr.length; i++)
// {arr[i] = Number(arr[i])};
// arr.reverse();
// console.log(arr);

//T⭑ -------------------------------------------------------------------------------
// // Bài 5: Viết chương trình đếm số nguyên âm trong một chuỗi.
// let input = prompt(` Hãy nhập một mảng số nguyên (các số cách nhau dấu ,)`);
// let arr = input.split(`,`);
// for (let i = 0; i < arr.length; i++) {
//   arr[i] = Number(arr[i]);
// }
// let count = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] < 0) {
//     count++;
//   }
// }
// console.log(` Có ${count} số nguyên âm trong dãy số nguyên bạn nhập!`);

//T⭑ -------------------------------------------------------------------------------
// Bài 6: Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử.
// Nhập phần tử số nguyên và tìm xem số đó có nằm trong mảng số nguyên không?
// Nếu có thuộc mảng số nguyên thì in ra "Number X is in the array"
// còn lại in ra "Number X is not in the array".
// let arr = [];
// for (i = 0; i < 10; i++) {
//   let input = Number(prompt(` Hãy nhập số nguyên thứ ${i + 1}`));
//   if (isNaN(input)) {
//     alert(` Bạn nhập không phải số !`);
//     i--;
//     continue;
//   } else {
//     arr.push(input);
//   }
// }
// while (true) {
//   let seach = Number(prompt(` Nhập số nguyên bạn muốn tìm :`));
//   if (isNaN(seach)) {
//     alert(` Bạn nhập không phải số !`);
//     continue;
//   } else {
//     if (arr.includes(seach)) {
//       console.log(`Number X is in the array`);
//     } else {
//       console.log(`Number X is not in the array`);
//     }
//   }
//   break;
// }

//T⭑ -------------------------------------------------------------------------------
// Bài 7: Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử. Chương trình sắp xếp mảng theo thứ tự giảm dần và hiển thị ra mảng đã được sắp xếp.

// let arr = [];
// for (let i = 0; i < 10; i++) {
//   let input = Number(prompt(`Hãy nhập số nguyên thứ ${i + 1}:`));
//   if (isNaN(input)) {
//     alert(` Bạn nhập không phải số ! Hãy nhập lại !`);
//     i--;
//     continue;
//   } else {
//     arr.push(input);
//   }
// }

// for (let i = 0; i < arr.length - 1; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] < arr[j]) {
//       let temp = arr[i];
//       arr[i] = arr[j];
//       arr[j] = temp;
//     }
//   }
// }
// console.log(arr);

//T⭑ -------------------------------------------------------------------------------
// Bài 8:  Viết chương trình khởi tạo nhập vào 2 mảng số nguyên gồm 10 phần tử,
// gọi là mảng a và b. Mảng c là một mảng được khai báo gồm 20 phần tử số nguyên.
//  Chương trình sẽ lưu các phần tử được nối từ hai mảng b và a vào mảng c.
// Hiển thị mảng c.

let arrA = [];
let arrB = [];

for (let i = 0; i < 10; i++) {
  let input1 = Number(prompt(`Hãy nhập số nguyên mảng a , thứ ${i + 1}:`));
  if (isNaN(input1)) {
    alert(` Bạn nhập không phải số ! Hãy nhập lại !`);
    i--;
    continue;
  } else {
    arrA.push(input1);
  }
}
for (let i = 0; i < 10; i++) {
  let input2 = Number(prompt(`Hãy nhập số nguyên mảng b, thứ ${i + 1}:`));
  if (isNaN(input2)) {
    alert(` Bạn nhập không phải số ! Hãy nhập lại !`);
    i--;
    continue;
  } else {
    arrB.push(input2);
  }
}

let arrC = arrB.concat(arrA);
console.log(arrC);
