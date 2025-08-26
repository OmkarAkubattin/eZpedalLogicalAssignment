// order.js
const { v4: uuidv4 } = require("uuid"); // for unique order IDs

class Order {
    constructor(item, amount) {
        this.orderId = uuidv4();   
        this.item = item;
        this.amount = amount;
        this.status = "pending";   
        this.createdAt = new Date();
    }
}


module.exports = { Order };
