// Định nghĩa lớp abstract Job có
//   Thuộc tính type
//   Phương thức printType để in ra loại công việc
//   Phương thức abstract calculateSalary để tính lương khi làm công việc đó.
// Định nghĩa lớp PartimeJob và lớp FulltimeJob kế thừa lớp Job.
//   Lớp PartimeJob có thêm thuộc tính workingHour.
// Phương thức calculateSalary để tính lương công việc.
//   Lương fulltime sẽ mặc định là 10.000.000, lương partime sẽ được tính theo công thức 30.000 * workingHour.

// Yêu cầu khởi tạo 2 đối tượng ParttimeJob và FulltimeJob và thực hiện in ra thông tin lương của 2 dối tượng đó

abstract class Job {
  type: string;
  constructor(type: string) {
    this.type = type;
  }

  printType(): string {
    return `cong viec :${this.type}`;
  }

  abstract calculateSalary(): string;
}

class Partime extends Job {
  workingHour: number;

  constructor(workingHour: number, type: string) {
    super(type);
    this.workingHour = workingHour;
  }
  calculateSalary(): string {
    
      return`tien luong Partime cua cong viec ${this.type} la ${(30000 * this.workingHour)} VND`
  }
}

class Fulltime extends Job{
    constructor(type: string){
        super(type)
    }
    calculateSalary(): string {
        return` tien luong Fulltime cua cong viec ${this.type } la: 10.000.000 VND`
    }
}

let staffPartime = new Partime(6, "nhan vien pha che")
console.log(staffPartime.calculateSalary());
console.log(staffPartime.printType());

let staffFulltime = new Fulltime('Quan ly cua hang')
console.log(staffFulltime.calculateSalary());
console.log(staffFulltime.printType());