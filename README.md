# Smart Route Finder & Pathfinding Visualizer

An interactive React application that visualizes how different pathfinding algorithms explore a grid and find routes while avoiding obstacles.

## Features

- **BFS (Breadth-First Search):** Finds the shortest path in an unweighted grid.
- **DFS (Depth-First Search):** Explores paths using depth-first traversal.
- **Dijkstra's Algorithm:** Finds the minimum-cost path using weighted nodes.
- **Interactive Grid:** Draw and remove walls by clicking or dragging.
- **Draggable Nodes:** Move the starting point and destination.
- **Weighted Nodes:** Add weighted cells to change path costs.
- **Random Maze Generation:** Generate random obstacles.
- **Animation Speed Control:** Adjust visualization speed.
- **Path Statistics:** View visited nodes, path length, path cost, execution time, and selected algorithm.
- **Clear Controls:** Clear the path or reset the entire board.

## Technologies Used

- React.js
- JavaScript
- HTML
- CSS
- Vite

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/kumaaraditya11/Smart-Route-Finder-Pathfinding-Visualizer
```

Navigate to the project folder:

```bash
cd Smart-Route-Finder
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Project Structure

```text
src/
├── algorithms/
│   ├── bfs.js
│   ├── dfs.js
│   └── dijkstra.js
├── components/
│   ├── Header.jsx
│   ├── Grid.jsx
│   └── Node.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Purpose

This project demonstrates the working of fundamental pathfinding algorithms through interactive visualization. It helps users understand how different algorithms explore nodes and calculate paths.

---
**Developed as a React project.**