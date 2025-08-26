// queue.js

let orderQueue = []; 

// Add order to queue
function enqueue(order) {
    orderQueue.push(order);
}

function dequeue() {
    if (orderQueue.length === 0) {
        return null;
    }
    const order = orderQueue.shift();
    return order;
}

// Check current queue
function getQueue() {
    return orderQueue;
}

module.exports = { enqueue, dequeue, getQueue };
