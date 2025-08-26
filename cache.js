// cache.js

const cache = {};

function saveToCache(order) {
    cache[order.orderId] = order;
    console.log(`Order ${order.orderId} saved to cache`);
}

function getFromCache(orderId) {
    return cache[orderId] || null;
}

module.exports = { saveToCache, getFromCache };
