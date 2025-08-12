/*Định nghĩa abstract class Shape có thuộc tính name, phương thức getName và phương thức abstract getSize.
phương thức getName để lấy ra tên của hình .
Định nghĩa lớp Rectangle kế thừa lớp Shape có thêm thuộc tính width và height.
getSize để in ra các kích cỡ của hình .*/
class Shape {
    constructor(fullName) {
        this.fullName = fullName;
    }
    getName() {
        return `ten hinh la: ${this.fullName}`;
    }
}
class Rectangle extends Shape {
    constructor(width, height, fullName) {
        super(fullName);
        this.width = width;
        this.height = height;
    }
    getSize() {
        return `chieu dai va chieu rong  cua hinh ${this.fullName} lan luot la ${this.width} va ${this.height} `;
    }
}
let result = new Rectangle(9, 8, "hinh chu nhat");
console.log(result.getName());
console.log(result.getSize());
