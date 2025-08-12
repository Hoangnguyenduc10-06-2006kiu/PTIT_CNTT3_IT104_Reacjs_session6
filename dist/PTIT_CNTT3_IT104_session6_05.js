class Vehicle {
    constructor(speed) {
        this.speed = speed;
    }
    speedUp() {
        this.speed++;
        return `toc do da duoc tang ${this.speed}`;
    }
    slowDown() {
        this.speed--;
        return `toc do da duoc giam ${this.speed}`;
    }
    stop() {
        this.speed = 0;
        return `dung lai`;
    }
}
let test = new Vehicle(7);
console.log(test.slowDown());
console.log(test.speedUp());
console.log(test.stop());
