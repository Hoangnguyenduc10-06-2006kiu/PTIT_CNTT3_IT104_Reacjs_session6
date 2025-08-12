/*
Tạo ra interface Geometry với 2 phương thức:
   calculateArea: tính diện tích.
   calculatePerimeter: tính chu vi.
Định nghĩa lớp Circle với thuộc tính private radius.
Định nghĩa lớp Rectangle với 2 thuộc tính private width và private height.
  Cả 2 lớp này đều cần implements interface Geometry và phải cài đặt các phương thức calculateArea và calculatePerimeter cho các lớp Circle và Rectangle
Khởi tạo 2 đối tượng Circle và Rectangle và thực hiện in ra chu vi và diện tích ra màn hình*/

interface Geometry {
  caculateArea(): number; // s
  caculatePerimeter(): number; // c
}

class circle implements Geometry {
  private radius: number;
  constructor(radius: number) {
    this.radius = radius;
  }
  caculateArea(): number {
    let answer1 = this.radius ** 2 * 3.14;
    return answer1;
  }
  caculatePerimeter(): number {
    let answer2 = this.radius * 2 * 3.14;
    return answer2;
  }
}

class Rectangle_ss06 implements Geometry {
  private width: number;
  private height: number;
  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  caculateArea(): number {
    let answer1 = this.width* this.height;
    return answer1;
  }
  caculatePerimeter(): number {
    let answer2 = (this.width + this.height) *2;
    return answer2;
  }
}

let  resultCircle = new circle(3)
console.log("dien tich hien tron",resultCircle.caculateArea());
console.log("chu vi hinh tron ",resultCircle.caculatePerimeter());

let resultRectangle = new Rectangle_ss06(3,4);
console.log("dien tich hinh chu nhat: ", resultRectangle.caculateArea());
console.log("chu vi hinh chu nhatL ", resultRectangle.caculatePerimeter());



