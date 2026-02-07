/**
 * 예제 4.1.22 연결 풀 기본 구조와 사용 흐름
 * 실행: node examples/part4/4-1/4-1-22-connection-pool.js
 */

const net = require('net');

class ConnectionPool {
  constructor({ host, port, maxConnections }) {
    this.host = host;
    this.port = port;
    this.maxConnections = maxConnections;
    this.activeConnections = new Set();
    this.availableConnections = [];
  }

  async acquire() {
    if (this.availableConnections.length > 0) {
      const conn = this.availableConnections.pop();
      this.activeConnections.add(conn);
      return conn;
    }

    if (this.activeConnections.size >= this.maxConnections) {
      throw new Error('연결 풀 한계 도달');
    }

    const conn = await this.createConnection();
    this.activeConnections.add(conn);
    return conn;
  }

  release(conn) {
    this.activeConnections.delete(conn);
    if (conn.destroyed) {
      return; // 이미 파괴된 연결은 재사용 불가
    }
    this.availableConnections.push(conn);
  }

  async createConnection() {
    return new Promise((resolve, reject) => {
      const socket = net.connect({ host: this.host, port: this.port });
      socket.on('connect', () => resolve(socket));
      socket.on('error', reject);
    });
  }
}

const server = net.createServer((socket) => {
  socket.on('data', () => {});
});

server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address();
  const pool = new ConnectionPool({ host: '127.0.0.1', port, maxConnections: 2 });

  const conn = await pool.acquire();
  conn.end();
  pool.release(conn);

  server.close();
});
