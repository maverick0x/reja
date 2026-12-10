const moment = require("moment");

const time = moment().format("HH:mm");

class Shop {
    #non = "non";
    #lagmon = "lagmon";
    #cola = "cola";
    constructor(non, lagmon, cola) {
        this.non = non;
        this.lagmon = lagmon;
        this.cola = cola;
    }

    qoldiq() {
        return `Hozir ${time} da ${this.non} ${this.#non} ta, ${this.lagmon} ${this.#lagmon} ta, ${this.cola} ${this.#cola} ta mavjud`;
    };

    sotish(item, qty) {
        if(item === this.#non) {
            return this.non -= qty;
        } else if(item === this.#lagmon) {
            return this.lagmon -= qty;
        } else if(item === this.#cola) {
            return this.cola -= qty;
        } else {
            return "Mavjud emas";
        }
    }
    qabul(item, qty) {
        if(item === this.#non) {
            return this.non += qty;
        } else if(item === this.#lagmon) {
            return this.lagmon += qty;
        } else if(item === this.#cola) {
            return this.cola += qty;
        } else {
            return "Mavjud emas";
        }
    }
}

const newShop = new Shop(3, 5, 6);
newShop.sotish("non", 2)
newShop.qabul("cola", 6)
console.log(newShop.qoldiq())
