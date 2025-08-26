// payment.js

function processPayment(order) {
    const isSuccess = Math.random() > 0.5;

    if (isSuccess) {
        console.log(`Payment successful for Order ${order.orderId}`);
        return "success";
    } else {
        console.log(`Payment failed for Order ${order.orderId}`);
        return "failed";
    }
}

module.exports = { processPayment };
