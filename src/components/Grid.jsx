import Node from "./Node";

function Grid({ grid, onMouseDown, onMouseEnter, onMouseUp }) {
  return (
    <div className="grid">
      {grid.map((row, rowIndex) => {
        return (
          <div className="grid-row" key={rowIndex}>
            {row.map((node, nodeIndex) => {
              return (
                <Node
                  key={`${node.row}-${node.col}`}
                  node={node}
                  onMouseDown={onMouseDown}
                  onMouseEnter={onMouseEnter}
                  onMouseUp={onMouseUp}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default Grid;