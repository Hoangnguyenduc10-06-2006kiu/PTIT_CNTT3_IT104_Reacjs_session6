/*
Định nghĩa lớp Student với các thuộc tính private id và name.
Tạo một mảng tất cả học sinh để chứa các thực thể được tạo ra từ lớp Student.

Định nghĩa lớp Classroom với thuộc tính students là mảng chứa các học sinh trong lớp.
Lớp Classroom có các phương thức:
showStudents: In ra danh sách các học sinh trong lớp.
addStudent: Thêm học sinh vào trong lớp.
filterStudent: Nhận tham số truyền vào là id của học sinh và lọc học sinh theo id.
    -addStudentInClass: Thêm học sinh từ mảng tất cả học sinh vào lớp học, và sau khi thêm, học sinh đó sẽ bị xóa khỏi mảng tất cả học sinh.
Tạo 6 thực thể từ lớp Student và thêm chúng vào mảng tất cả học sinh.
Tạo 2 thực thể từ lớp Classroom và thêm học sinh cho mỗi lớp. Mỗi lớp học sẽ có 3 học sinh. */

class Student {
  private name: string;
  private id: number;

  constructor(name: string, id: number) {
    this.id = id;
    this.name = name;
  }

  showID(): number {
    return this.id;
  }

  showName(): string {
    return this.name;
  }
  setName(NewName:string):void{
    this.name = NewName;
  }
}
let studentList: Student[] = [];

class Classroom {
  studentsClass: Student[];

  constructor() {
    this.studentsClass = [];
  }

  showStudents(): any {
    if (this.studentsClass.length === 0) {
      return `khong co hoc sinh trong lop`;
    }
    this.studentsClass.forEach((student) =>
      console.log(
        `ID hoc sinh: ${student.showID()} | Ten hoc sinh: ${student.showName()}`
      )
    );
  }

  addStudent(newstudent: Student): any {
    this.studentsClass.push(newstudent);
  }

  filterStudent(idchek: number): any {
    return this.studentsClass.filter((student) => student.showID() === idchek);
  }

  addStudentInClass(idchek: number) {
    let check = studentList.findIndex((student) => student.showID() === idchek);

    if (check !== -1) {
      this.studentsClass.push(studentList[check]);
      studentList.splice(check, 1);
    } else {
      console.log(
        `ko tim thay hoc sinh co id ${idchek} trong tat ca hoc sinh de day vao lop`
      );
    }
  }

  removeStudent(idCheck: number) {
    let check = this.studentsClass.findIndex(
      (student) => student.showID() === idCheck
    );
    if (check !== -1) {
      studentList.push(this.studentsClass[check]);
      this.studentsClass.splice(check, 1);
    } else {
      console.log("chua the xoa nguoi nay khoi lop");
    }
  }

  editStudent(idCheck: number, NewName: string) {
    let check = this.studentsClass.findIndex(
      (student) => student.showID() === idCheck
    );

    if (check !== -1) {
      this.studentsClass[check].setName(NewName);
    } else {
      console.log("chua the thay doi nguoi nay khoi lop");
    }
  }
}
let student1 = new Student("duc", 1);
let student2 = new Student("huy", 2);
let student3 = new Student("tuan", 3);
let student4 = new Student("tu", 4);
let student5 = new Student("hoang", 5);
let student6 = new Student("nguyen", 6);

studentList.push(student1);
studentList.push(student2);
studentList.push(student3);
studentList.push(student4);
studentList.push(student5);
studentList.push(student6);

let classFirt = new Classroom();
let classSecond = new Classroom();

classFirt.addStudentInClass(1);
classFirt.addStudentInClass(2);
classFirt.addStudentInClass(3);

classSecond.addStudentInClass(4);
classSecond.addStudentInClass(5);
classSecond.addStudentInClass(6);

console.log("lop thu nhat");
classFirt.showStudents();

console.log("lop thu hai");
classSecond.showStudents();

classFirt.removeStudent(1)
classFirt.editStudent(2, "doiten1");
classSecond. removeStudent(6);
classSecond.editStudent(4, "doiten2");

console.log("lop thu nhat sau khi xoa va doi ten");
classFirt.showStudents();

console.log("lop thu hai sau khi xoa va doi ten");
classSecond.showStudents();

