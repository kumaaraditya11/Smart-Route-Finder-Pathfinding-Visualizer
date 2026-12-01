function Node({ node, onMouseDown, onMouseEnter, onMouseUp }) {
  const {
    row,
    col,
    isStart,
    isEnd,
    isWall,
    isWeight,
    isVisited,
    isPath
  } = node;

  let className = "node";

  if (isStart) {
    className += " node-start";
  } else if (isEnd) {
    className += " node-end";
  } else if (isWall) {
    className += " node-wall";
  } else if (isPath) {
    className += " node-path";
  } else if (isVisited) {
    className += " node-visited";
  } else if (isWeight) {
    className += " node-weight";
  }

  return (
    <div
      id={`node-${row}-${col}`}
      className={className}
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      onMouseUp={onMouseUp}
    ></div>
  );
}

export default Node;