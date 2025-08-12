interface changeSpeed {
  speedUp(): string | number; //Tăng tốc độ.
  slowDown(): string | number; //Giảm tốc độ.
  stop(): string | number; //Dừng phương tiện.
}

class Vehicle implements changeSpeed {
  private speed: number;
  constructor(speed: number) {
    this.speed = speed;
  }

  speedUp():string|number {
    this.speed++;
    return`toc do da duoc tang ${this.speed}`
  }
  slowDown() {
    this.speed--;
    return `toc do da duoc giam ${this.speed}`;
  }
  stop() {
    this.speed=0
    return `dung lai`;
  }
}

let test =new Vehicle(7)
console.log(test.slowDown());
console.log(test.speedUp());
console.log(test.stop());
