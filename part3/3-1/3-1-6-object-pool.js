/**
 * 예제 3.1.6 트레이딩 시스템의 주문 객체 풀링
 * 실행: node examples/part3/3-1/3-1-6-object-pool.js
 */

class OrderPool {
  constructor(size) {
    this.pool = [];
    for (let i = 0; i < size; i++) {
      this.pool.push({
        id: 0,
        symbol: '',
        side: '',
        price: 0,
        quantity: 0,
        timestamp: 0,
        inUse: false,
      });
    }
  }

  acquire() {
    for (const order of this.pool) {
      if (!order.inUse) {
        order.inUse = true;
        return order;
      }
    }
    const newOrder = {
      id: 0,
      symbol: '',
      side: '',
      price: 0,
      quantity: 0,
      timestamp: 0,
      inUse: true,
    };
    this.pool.push(newOrder);
    return newOrder;
  }

  release(order) {
    order.inUse = false;
  }
}

const orderPool = new OrderPool(1000);
let nextOrderId = 1;

function handleTick(symbol, side, price, quantity) {
  const order = orderPool.acquire();
  order.id = nextOrderId++;
  order.symbol = symbol;
  order.side = side;
  order.price = price;
  order.quantity = quantity;
  order.timestamp = Date.now();

  const accepted = order.price > 0 && order.quantity > 0;
  orderPool.release(order);
  return accepted;
}

handleTick('AAPL', 'BUY', 178.45, 100);
handleTick('TSLA', 'SELL', 245.1, 50);
