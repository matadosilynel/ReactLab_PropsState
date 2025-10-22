import Greeting from "./Greeting";
import Counter from "./Counter";
import InputFocus from "./InputFocus";
import ParentCounter from "./ParentCounter";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>React Lab: Props & State</h1>

      <section>
        <h3>Greeting Components</h3>
        <Greeting name="Nic" />
        <Greeting name="Mizzy" />
        <Greeting name="Ilynel" />
      </section>

      <section>
        <Counter />
      </section>

      <section>
        <InputFocus />
      </section>

      <section>
        <ParentCounter />
      </section>
    </div>
  );
}
