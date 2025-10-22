import PropTypes from "prop-types";

export default function Greeting({ name, age }) {
  return (
    <div>
      <h2>Hello, {name}!</h2>
      {age !== undefined && <div>Age: {age}</div>}
    </div>
  );
}

Greeting.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number
};
