import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ marginTop: 20 }}>
      <h3>Counter</h3>
      <div style={{ fontSize: 24 }}>{count}</div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: 8 }}>Decrement</button>
    </div>
  );
}
