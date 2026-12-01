function dfs(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const stack = [startNode];

  const visited = new Set();
  const parent = new Map();

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1]
  ];

  const getKey = (node) => `${node.row}-${node.col}`;

  visited.add(getKey(startNode));

  let found = false;

  while (stack.length > 0) {
    const currentNode = stack.pop();

    visitedNodesInOrder.push(currentNode);

    if (
      currentNode.row === endNode.row &&
      currentNode.col === endNode.col
    ) {
      found = true;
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
      const key = getKey(neighbor);

      if (neighbor.isWall || visited.has(key)) {
        continue;
      }

      visited.add(key);
      parent.set(key, currentNode);
      stack.push(neighbor);
    }
  }

  const nodesInShortestPathOrder = [];

  if (found) {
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

export default dfs;