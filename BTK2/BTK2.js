// Câu 1.
// 1.1.
let string = "Quý, Nam, Lan, Hùng, Nam";
const student = string.split(",");
console.log("mang ban dau",student);

// 1.2.
let reverse = student.reverse();
console.log("mang sau khi dao nguoc",reverse);

// 1.3
let resultSearch = student.indexOf("Lan");
if (resultSearch !== -1) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}

// 1.4
console.log("Vị trí đầu tiên của tên Nam trong mảng: ", student.length - 1);

// Câu 2
let monny = [100 , 200, 300, 400];

// for of
for (const element of monny) {
    console.log(element);
}

for (let index in monny) {
    console.log(monny[index]);
}

// for truyền thống

for (let i = 0; i<= student.length; i+=2) {
    if (i % 2 === 0) {
        console.log("Tổng các phần tử trong mảng", monny.length[i]);
    }
}