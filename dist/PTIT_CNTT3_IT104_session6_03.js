// abstract method la cac phuong thuc dc an logic di, no chi dc viet trong absstract , su dung khi can tai su dung voi cac logic khac nhau , cac lop con ke thua no bat buoc phai viet cac logic cho cac phuong thuc dc dinh nghia o abs class
class car {
    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
}
class chill extends car {
    constructor(name, year) {
        super(name, year);
    }
    showName() {
        return `${this.name}`;
    }
    showYear() {
        let result = this.year;
        return result;
    }
}
// method thuong la cac phuong thuc dc viet luon logic , no co the dc virt trong tat ca cac class , cac lop con ke thua no co the dung den no hoac khong 
class Animal {
    sound() {
        console.log("Âm thanh động vật");
    }
}
class Dog extends Animal {
    move() {
        console.log("Chó chạy");
    }
}
