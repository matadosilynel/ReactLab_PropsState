export default function ChildDisplay({ value }) {
  return (
    <div style={{ marginTop: 10 }}>
      <h4>Child Display</h4>
      <div style={{ fontSize: 20 }}>Value from parent: {value}</div>
    </div>
  );
}