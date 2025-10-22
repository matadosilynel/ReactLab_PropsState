import { useRef } from "react";

export default function InputFocus() {
  const inputRef = useRef(null);
  return (
    <div style={{ marginTop: 20 }}>
      <h3>Input Focus</h3>
      <input ref={inputRef} placeholder="Type here" />
      <button onClick={() => inputRef.current && inputRef.current.focus()} style={{ marginLeft: 8 }}>
        Focus
      </button>
    </div>
  );
}