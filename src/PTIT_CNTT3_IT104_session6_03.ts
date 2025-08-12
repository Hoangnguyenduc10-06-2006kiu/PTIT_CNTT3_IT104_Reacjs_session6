// abstract method la cac phuong thuc dc an logic di, no chi dc viet trong absstract , su dung khi can tai su dung voi cac logic khac nhau , cac lop con ke thua no bat buoc phai viet cac logic cho cac phuong thuc dc dinh nghia o abs class

abstract class car {
  name: string;
  year: number;
  constructor(name: string, year: number) {
    this.name = name;
    this.year = year;
  }

  abstract showName(): string;
  abstract showYear(): number;

}

class chill extends car {
  constructor(name: string, year: number) {
    super(name, year)
  }
  showName(): string {
      return`${this.name}`
  }
  showYear(): number {
    let result :number= this.year
      return result;
  }
}


// method thuong la cac phuong thuc dc viet luon logic , no co the dc virt trong tat ca cac class , cac lop con ke thua no co the dung den no hoac khong 

 class Animal {
  sound(): void {
    console.log("Âm thanh động vật");
  }
}

class Dog extends Animal {
  move(): void {
    console.log("Chó chạy");
  }
}



