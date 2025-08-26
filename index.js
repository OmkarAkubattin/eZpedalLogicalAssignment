// index.js
const { Order } = require("./order");
const { enqueue, dequeue } = require("./queue");
const { processPayment } = require("./payment");
const { saveToCache } = require("./cache");
const { generateToken, validateToken } = require("./auth");

function placeOrder(orderData, userToken) {
    if (!validateToken(userToken)) {
        return " Unauthorized request!";
    }

    // Validate input
    if (!orderData || !orderData.item || !orderData.amount) {
        return " Invalid order data! (must include { item, amount })";
    }

    // Check saveToCache
    if (saveToCache[orderData.item]) {
        console.log(" Returning from saveToCache");
        return saveToCache[orderData.item];
    }

    // Create new Order object
    const order = new Order(orderData.item, orderData.amount);

    enqueue(order);
    const orderFromQueue = dequeue();

    // Payment
    const paymentStatus = processPayment(orderFromQueue);
    orderFromQueue.status = paymentStatus === "success" ? "confirmed" : "failed";

    // Save to saveToCache
     saveToCache({ ...orderFromQueue, orderId: orderData.item }); 

    return orderFromQueue;
}

// DEMO
const token = generateToken("user123");

console.log("---- VALID CASES ----");
console.log(placeOrder({ item: "Mobile", amount: 20000 }, token)); //  fresh order
console.log(placeOrder({ item: "Mobile", amount: 20000 }, token)); //  comes from saveToCache

console.log("---- INVALID CASES ----");
console.log(placeOrder({}, token));                     //  Invalid order data
console.log(placeOrder({ item: "Laptop" }, token));     //  amount missing

console.log("---- UNAUTHORIZED ----");
console.log(placeOrder({ item: "TV", amount: 40000 }, "wrongToken")); //  Unauthorized
