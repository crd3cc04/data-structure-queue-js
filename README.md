# 📚 Queue Data Structure (JavaScript)

A simple, from‑scratch implementation of a **Queue** in JavaScript, complete with Jest tests and clean documentation. This project demonstrates core CS fundamentals used in interviews and real‑world engineering.

---

## 🧱 Features

- `enqueue()` — Add an element  
- `dequeue()` — Remove and return the first element  
- `peek()` — View the first element  
- `isEmpty()` — Check if the queue is empty  
- `size()` — Get the number of elements  

---

## 🛠️ Implementation

```js
class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(element) {
    this.items.push(element);
  }

  dequeue() {
    return this.items.length === 0 ? null : this.items.shift();
  }

  peek() {
    return this.items.length === 0 ? null : this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }
}

module.exports = Queue;
```

---

## 🧪 Running Tests

```bash
npm test
```

Expected output:

```
PASS  tests/queue.test.js
```

---

## 📊 Time & Space Complexity

| Operation | Time | Space |
|----------|------|--------|
| enqueue  | O(1) | O(n)   |
| dequeue  | O(n) | O(n)   |
| peek     | O(1) | O(n)   |
| isEmpty  | O(1) | O(1)   |
| size     | O(1) | O(1)   |

---

## 🚀 Why This Project Matters

Implementing data structures manually shows:

- Strong CS fundamentals  
- Understanding of memory and operations  
- Ability to write clean, testable code  
- Interview readiness  

This is a perfect addition to a professional GitHub portfolio.
# data-structure-queue-js