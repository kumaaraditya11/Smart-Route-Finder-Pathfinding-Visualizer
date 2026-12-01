import { useState } from "react";
import Header from "./components/Header";
import Grid from "./components/Grid";
import bfs from "./algorithms/bfs";
import dfs from "./algorithms/dfs";
import dijkstra from "./algorithms/dijkstra";

const ROWS = 20;
const COLS = 35;

const START_NODE = { row: 10, col: 5 };
const END_NODE = { row: 10, col: 29 };

function createNode(row, col) {
  return {
    row,
    col,
    isStart: row === START_NODE.row && col === START_NODE.col,
    isEnd: row === END_NODE.row && col === END_NODE.col,
    isWall: false,
    isVisited: false,
    isPath: false,
    isWeight: false,
  };
}

function createGrid() {
  const grid = [];

  for (let row = 0; row < ROWS; row++) {
    const currentRow = [];

    for (let col = 0; col < COLS; col++) {
      currentRow.push(createNode(row, col));
    }

    grid.push(currentRow);
  }

  return grid;
}


function App() {
  const [draggingNode, setDraggingNode] = useState(null);
  const [grid, setGrid] = useState(createGrid);
  const [mousePressed, setMousePressed] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(12);
  const [isWeightMode, setIsWeightMode] = useState(false);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("BFS");
  const [stats, setStats] = useState({
  visited: 0,
  pathLength: 0,
  pathCost: 0,
  time: 0,
  algorithm: "BFS"
});

  function generateMaze() {
  if (isRunning) {
    return;
  }

  const newGrid = createGrid();

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const node = newGrid[row][col];

      if (!node.isStart && !node.isEnd) {
        node.isWall = Math.random() < 0.28;
      }
    }
  }

  setGrid(newGrid);

  setStats({
  visited: 0,
  pathLength: 0,
  pathCost: 0,
  time: 0,
  algorithm: selectedAlgorithm
});
}

  function selectAlgorithm(algorithm) {
  if (isRunning) {
    return;
  }

  setSelectedAlgorithm(algorithm);
}


  function handleMouseDown(row, col) {
  if (isRunning) {
    return;
  }

  const node = grid[row][col];

  if (node.isStart) {
    setDraggingNode("start");
    return;
  }

  if (node.isEnd) {
    setDraggingNode("end");
    return;
  }

  const newGrid = grid.map(row =>
    row.map(node => ({ ...node }))
  );

  const currentNode = newGrid[row][col];

  if (isWeightMode) {
    currentNode.isWeight = !currentNode.isWeight;
    currentNode.isWall = false;
  } else {
    currentNode.isWall = !currentNode.isWall;
    currentNode.isWeight = false;
  }

  setGrid(newGrid);
  setMousePressed(true);
}

 function handleMouseEnter(row, col) {
  if (isRunning) {
    return;
  }

  if (draggingNode) {
    const newGrid = grid.map(row =>
      row.map(node => ({ ...node }))
    );

    const targetNode = newGrid[row][col];

    if (targetNode.isWall) {
      return;
    }

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (draggingNode === "start") {
          newGrid[r][c].isStart = false;
        } else {
          newGrid[r][c].isEnd = false;
        }
      }
    }

    targetNode.isWeight = false;

    if (draggingNode === "start") {
      targetNode.isStart = true;
    } else {
      targetNode.isEnd = true;
    }

    setGrid(newGrid);
    return;
  }

  if (!mousePressed) {
    return;
  }

  const newGrid = grid.map(row =>
    row.map(node => ({ ...node }))
  );

  const node = newGrid[row][col];

  if (node.isStart || node.isEnd) {
    return;
  }

  if (isWeightMode) {
    node.isWeight = true;
    node.isWall = false;
  } else {
    node.isWall = true;
    node.isWeight = false;
  }

  setGrid(newGrid);
}

  function handleMouseUp() {
  setMousePressed(false);
  setDraggingNode(null);
}

  function clearPath() {
  if (isRunning) {
    return;
  }

  const newGrid = grid.map(row =>
    row.map(node => ({
      ...node,
      isVisited: false,
      isPath: false
    }))
  );

  setGrid(newGrid);

  setStats({
  visited: 0,
  pathLength: 0,
  pathCost: 0,
  time: 0,
  algorithm: selectedAlgorithm
});
}

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function visualizeBFS() {
  if (isRunning) {
    return;
  }

  setIsRunning(true);

  const cleanGrid = grid.map(row =>
    row.map(node => ({
      ...node,
      isVisited: false,
      isPath: false
    }))
  );

  setGrid(cleanGrid);

  const startTime = performance.now();

  const startNode = cleanGrid.flat().find(node => node.isStart);
const endNode = cleanGrid.flat().find(node => node.isEnd);

  let algorithm;

if (selectedAlgorithm === "BFS") {
  algorithm = bfs;
} else if (selectedAlgorithm === "DFS") {
  algorithm = dfs;
} else {
  algorithm = dijkstra;
}

  const {
    visitedNodesInOrder,
    nodesInShortestPathOrder
  } = algorithm(cleanGrid, startNode, endNode);

  const executionTime = performance.now() - startTime;
  const pathCost = nodesInShortestPathOrder.length > 0
  ? nodesInShortestPathOrder.slice(1).reduce((total, node) => {
      return total + (node.isWeight ? 5 : 1);
    }, 0)
  : 0;

  for (const node of visitedNodesInOrder) {
    setGrid(prevGrid => {
      const newGrid = prevGrid.map(row =>
        row.map(cell => ({ ...cell }))
      );

      const current = newGrid[node.row][node.col];

      if (!current.isStart && !current.isEnd) {
        current.isVisited = true;
      }

      return newGrid;
    });

    await delay(animationSpeed);
  }

  for (const node of nodesInShortestPathOrder) {
    setGrid(prevGrid => {
      const newGrid = prevGrid.map(row =>
        row.map(cell => ({ ...cell }))
      );

      const current = newGrid[node.row][node.col];

      if (!current.isStart && !current.isEnd) {
        current.isPath = true;
      }

      return newGrid;
    });

    await delay(animationSpeed * 2);
  }

  setStats({
  visited: visitedNodesInOrder.length,
  pathLength: nodesInShortestPathOrder.length > 0
    ? nodesInShortestPathOrder.length - 1
    : 0,
  pathCost: pathCost,
  time: executionTime.toFixed(3),
  algorithm: selectedAlgorithm
});

  setIsRunning(false);
}

  function clearBoard() {
    if (isRunning) {
      return;
    }

    setGrid(createGrid());

    setStats({
  visited: 0,
  pathLength: 0,
  pathCost: 0,
  time: 0,
  algorithm: "BFS"
});
  }

  return (
    <div className="app" onMouseUp={handleMouseUp}>
      <Header />

      <main className="main-container">

        <section className="welcome">
          <div>
            <p className="subtitle">ALGORITHM VISUALIZATION</p>
            <h1>Smart Route Finder</h1>
            <p className="description">
              Explore pathfinding algorithms and visualize how they
              discover the shortest route through obstacles.
            </p>
          </div>

          <div className="badge">● LIVE VISUALIZATION</div>
        </section>

        <section className="dashboard">

          <div className="control-panel">
            <h3>Controls</h3>
            <p>Select an algorithm</p>

            <button
  className={`algorithm-btn ${selectedAlgorithm === "BFS" ? "active" : ""}`}
  onClick={() => selectAlgorithm("BFS")}
>
  BFS
</button>

<button
  className={`algorithm-btn ${selectedAlgorithm === "DFS" ? "active" : ""}`}
  onClick={() => selectAlgorithm("DFS")}
>
  DFS
</button>

<button
  className={`algorithm-btn ${selectedAlgorithm === "Dijkstra" ? "active" : ""}`}
  onClick={() => selectAlgorithm("Dijkstra")}
>
  Dijkstra
</button>
            <div className="speed-control">
  <div className="speed-heading">
    <p>Animation Speed</p>
    <span>
      {animationSpeed === 5
        ? "Fast"
        : animationSpeed === 12
        ? "Normal"
        : "Slow"}
    </span>
  </div>

  <input
    type="range"
    min="5"
    max="40"
    step="1"
    value={animationSpeed}
    onChange={(e) => setAnimationSpeed(Number(e.target.value))}
    disabled={isRunning}
  />
</div>
            <div className="divider"></div>

            <h3>Grid Actions</h3>
            <button
  className={`action-btn ${isWeightMode ? "active" : ""}`}
  onClick={() => setIsWeightMode(!isWeightMode)}
  disabled={isRunning}
>
  {isWeightMode ? "✓ Weight Mode ON" : "Weight Mode OFF"}
</button>
            <button
  className="action-btn"
  onClick={generateMaze}
  disabled={isRunning}
>
  Generate Random Maze
</button>

            <button
  className="action-btn"
  onClick={clearPath}
  disabled={isRunning}
>
  Clear Path
</button>

            <button className="action-btn" onClick={clearBoard}>
              Clear Board
            </button>

            <button
  className="visualize-btn"
  onClick={visualizeBFS}
  disabled={isRunning}
>
  {isRunning ? "Visualizing..." : `▶ Visualize ${selectedAlgorithm}`}
</button>

{!isRunning && stats.visited > 0 && (
  <p className={`result-message ${stats.pathLength > 0 ? "success" : "failure"}`}>
    {stats.pathLength > 0
      ? "✓ Path found successfully!"
      : "✕ No path found!"}
  </p>
)}
          </div>

          <div className="grid-panel">

            <div className="grid-heading">
              <h3>Pathfinding Grid</h3>
              <span>20 × 35 Grid</span>
            </div>

            <Grid
              grid={grid}
              onMouseDown={handleMouseDown}
              onMouseEnter={handleMouseEnter}
              onMouseUp={handleMouseUp}
            />

            <div className="legend">
  <span><i className="start-color"></i> Start</span>
  <span><i className="end-color"></i> Destination</span>
  <span><i className="wall-color"></i> Wall</span>
  <span><i className="weight-color"></i> Weighted Node</span>
  <span><i className="visited-color"></i> Visited</span>
  <span><i className="path-color"></i> Shortest Path</span>
</div>

          </div>
        </section>

        <section className="stats">

          <div className="stat-card">
            <p>VISITED NODES</p>
            <h2>{stats.visited}</h2>
          </div>

          <div className="stat-card">
            <p>PATH LENGTH</p>
            <h2>{stats.pathLength}</h2>
          </div>

          <div className="stat-card">
  <p>PATH COST</p>
  <h2>{stats.pathCost}</h2>
</div>

          <div className="stat-card">
            <p>EXECUTION TIME</p>
            <h2>{stats.time} ms</h2>
          </div>

          <div className="stat-card">
            <p>ALGORITHM</p>
            <h2>{stats.algorithm}</h2>
          </div>

        </section>
      <section className="info-section">
  <h2>About This Project</h2>
  <p>
    Smart Route Finder is an interactive pathfinding visualizer
    that demonstrates how different algorithms explore a grid
    to find routes while avoiding obstacles.
  </p>

  <div className="algorithm-info">
    <div>
      <h3>BFS</h3>
      <p>Finds the shortest path in an unweighted grid.</p>
    </div>

    <div>
      <h3>DFS</h3>
      <p>Explores one direction deeply before backtracking.</p>
    </div>

    <div>
      <h3>Dijkstra</h3>
      <p>Finds the minimum-cost path using weighted nodes.</p>
    </div>
  </div>
</section>
      </main>
    </div>
  );
}


export default App;