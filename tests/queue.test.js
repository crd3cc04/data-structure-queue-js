const Queue = require('../src/queue');

test('enqueue adds elements to the queue', () => {
  const queue = new Queue();
  queue.enqueue(1);
  queue.enqueue(2);
  expect(queue.size()).toBe(2);
});

test('dequeue removes and returns the first element', () => {
  const queue = new Queue();
  queue.enqueue(10);
  queue.enqueue(20);
  expect(queue.dequeue()).toBe(10);
  expect(queue.size()).toBe(1);
});

test('peek returns the first element without removing it', () => {
  const queue = new Queue();
  queue.enqueue(5);
  queue.enqueue(15);
  expect(queue.peek()).toBe(5);
  expect(queue.size()).toBe(2);
});

test('isEmpty returns true for an empty queue', () => {
  const queue = new Queue();
  expect(queue.isEmpty()).toBe(true);
});

test('dequeue returns null when queue is empty', () => {
  const queue = new Queue();
  expect(queue.dequeue()).toBeNull();
});
