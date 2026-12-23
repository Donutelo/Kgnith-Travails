/* 
I am using the order:
[0, 0]: [1, 2], [2, 1]
[0, 1]: [2, 2], [1, 3]
...
[7, 7]: [5, 6], [6, 5]

In the list would be:

[[[1, 2], [2, 1]], 
  [[2, 2], [1, 3]],
  ...
  [[5, 6], [6, 5]]]
*/
const adjacencyList = Array.from({ length: 64 }, () => []);

let length = adjacencyList.length;
let position = [0, 0];
let movements = [
  [-2, 1],
  [2, -1],
  [2, 1],
  [-2, -1],
  [-1, 2],
  [1, -2],
  [-1, -2],
  [1, 2],
];
let newPosition;

// Populating the possible moves for the knight in the chassboard
for (let i = 0; i < length; i++) {
  position = [Math.floor(i / 8), i % 8];

  for (const movement of movements) {
    newPosition = movement.map((value, i) => value + position[i]);
    if (newPosition.every((value) => value >= 0 && value <= 7)) {
      adjacencyList[i].push(newPosition);
    }
  }
}

/**
 * Creates a linked-list node containing the given value.
 * @param {*} [value=null] The value to store in the node.
 * @returns {{value: *, nextNode: (Object|null)}} The new node.
 */
function createNode(value = null) {
  const node = {
    value,
    nextNode: null,
  };

  return node;
}

/**
 * Creates a linked-list queue with FIFO operations.
 * @returns {Object} An object with methods to enqueue, dequeue, inspect, and query the queue.
 */
function createLinkedList() {
  const obj = {
    head: null,
    tail: null,

    getTail() {
      return this.tail?.value;
    },

    enqueue(value) {
      const node = createNode(value);

      if (this.head === null) {
        this.head = node;
      } else {
        this.tail.nextNode = node;
      }

      this.tail = node;
    },

    dequeue() {
      if (this.head === null) return undefined;

      const node = this.head;
      this.head = this.head.nextNode;

      if (this.head === null) this.tail = null;

      return node;
    },

    isEmpty() {
      return this.head === null;
    },

    get(node = null) {
      if (node === null) return undefined;

      const value = node.value;
      const valueIndex = value[0] * 8 + value[1];
      const neighbours = [];

      adjacencyList[valueIndex].forEach((value) => neighbours.push(value));

      return neighbours;
    },
  };

  return obj;
}

/**
 * Performs a breadth-first search from the given node and returns each
 * reachable position's predecessor coordinates.
 * @param {Node} node The starting node, whose value is [x, y].
 * @returns {([number, number] | null)[]} Predecessor coordinates, indexed by position; null for the starting position and unreachable positions.
 */
function solve(node) {
  const queue = createLinkedList();
  const value = node.value;
  queue.enqueue(value);

  const visited = Array.from({ length: 64 }, () => false);
  let index = value[0] * 8 + value[1];
  visited[index] = true;

  const prev = Array.from({ length: 64 }, () => null);

  while (!queue.isEmpty()) {
    const headNode = queue.dequeue();
    const neighbours = queue.get(headNode);

    for (const next of neighbours) {
      index = next[0] * 8 + next[1];
      if (!visited[index]) {
        queue.enqueue(next);
        visited[index] = true;
        prev[index] = headNode.value;
      }
    }
  }

  return prev;
}

/**
 * Receives the origin and destination coordinates and the predecessor list,
 * and returns the shortest path between them.
 * @param {[number, number]} origin Origin coordinates: [x, y].
 * @param {[number, number]} destiny Destination coordinates: [x, y].
 * @param {([number, number] | null)[]} prev Predecessor coordinates; null indicates no predecessor.
 * @returns {[number, number][]} The path as a list of coordinates.
 */
function reconstructPath(origin, destiny, prev) {
  const path = [];

  for (
    let i = destiny[0] * 8 + destiny[1], value = prev[i], currentNode = destiny;
    ;
  ) {
    path.push(currentNode);
    if (value === null) break;
    i = value[0] * 8 + value[1];
    currentNode = [Math.floor(i / 8), i % 8];
    value = prev[i];
  }

  path.reverse();

  if (origin.every((value, i) => value === path[0][i])) return path;

  return [];
}

/**
 * Finds and prints the shortest sequence of knight moves between two positions.
 * @param {[number, number]} origin The starting position as [x, y].
 * @param {[number, number]} destiny The destination position as [x, y].
 * @returns {void}
 */
function knightMoves(origin, destiny) {
  let originNode = createNode(origin);
  let prev = solve(originNode);
  let path = reconstructPath(origin, destiny, prev);

  let length = path.length;
  console.log(`You made it in ${length - 1} moves! Here's your path:`);
  for (let i = 0; i < length; i++) {
    console.log(`[${path[i]}]`);
  }
}

const [origin, destiny] = process.argv
  .slice(2)
  .map((arg) => arg.split(",").map(Number));

const isValid = (pos) =>
  pos?.length === 2 &&
  pos.every((n) => Number.isInteger(n) && n >= 0 && n <= 7);

if (isValid(origin) && isValid(destiny)) {
  knightMoves(origin, destiny);
} else {
  console.log('Use: node "Knight Travails.js" 0,0 7,7');
}