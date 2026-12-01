function dijkstra(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const distances = {};
  const parent = new Map();
  const visited = new Set();

  const getKey = (node) => `${node.row}-${node.col}`;

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1]
  ];

  distances[getKey(startNode)] = 0;

  const priorityQueue = [
    { node: startNode, distance: 0 }
  ];

  while (priorityQueue.length > 0) {
    priorityQueue.sort((a, b) => a.distance - b.distance);

    const current = priorityQueue.shift();
    const currentNode = current.node;
    const currentKey = getKey(currentNode);

    if (visited.has(currentKey)) {
      continue;
    }

    visited.add(currentKey);
    visitedNodesInOrder.push(currentNode);

    if (
      currentNode.row === endNode.row &&
      currentNode.col === endNode.col
    ) {
      break;
    }

    for (const [rowChange, colChange] of directions) {
      const newRow = currentNode.row + rowChange;
      const newCol = currentNode.col + colChange;

      if (
        newRow < 0 ||
        newRow >= grid.length ||
        newCol < 0 ||
        newCol >= grid[0].length
      ) {
        continue;
      }

      const neighbor = grid[newRow][newCol];
      const neighborKey = getKey(neighbor);

      if (neighbor.isWall || visited.has(neighborKey)) {
        continue;
      }

      const movementCost = neighbor.isWeight ? 5 : 1;
      const newDistance = current.distance + movementCost;

      if (
        distances[neighborKey] === undefined ||
        newDistance < distances[neighborKey]
      ) {
        distances[neighborKey] = newDistance;

        parent.set(neighborKey, currentNode);

        priorityQueue.push({
          node: neighbor,
          distance: newDistance
        });
      }
    }
  }

  const nodesInShortestPathOrder = [];

  if (visited.has(getKey(endNode))) {
    let current = endNode;

    while (current) {
      nodesInShortestPathOrder.unshift(current);

      if (
        current.row === startNode.row &&
        current.col === startNode.col
      ) {
        break;
      }

      current = parent.get(getKey(current));
    }
  }

  return {
    visitedNodesInOrder,
    nodesInShortestPathOrder
  };
}

export default dijkstra;