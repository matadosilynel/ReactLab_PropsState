import { useState } from "react";
import ChildDisplay from "./ChildDisplay";

export default function ParentCounter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ marginTop: 20 }}>
      <h3>Parent Counter</h3>
      <div style={{ fontSize: 24 }}>Parent count: {count}</div>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: 8 }}>Decrease</button>
      <ChildDisplay value={count} />
    </div>
  );
}