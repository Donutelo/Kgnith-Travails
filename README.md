# Knights Travails

Solution to [The Odin Project](https://www.theodinproject.com/)'s Knights Travails exercise in JavaScript. It finds the shortest path for a knight between two squares on a chessboard using breadth-first search (BFS).

## How it works

1. The board is represented as a graph: an adjacency list with 64 squares, each storing the knight's legal moves from that square.
2. A BFS starts at the origin, using a FIFO queue built on a linked list, and records the predecessor of each visited square.
3. The path is rebuilt by following the predecessors back from the destination, then reversed.

## Usage

Requires [Node.js](https://nodejs.org/).

```bash
node "Knight Travails.js" 0,0 7,7
```

The first argument is the origin and the second is the destination, each written as `x,y` with no spaces. Coordinates are integers from `0` to `7`. If an argument is missing or invalid, a usage message is shown.

## Example

```bash
node "Knight Travails.js" 0,0 0,7
```

Output:

```
You made it in 5 moves! Here's your path:
[0,0]
[2,1]
[0,2]
[2,3]
[1,5]
[0,7]
```
