import { Fragment } from "react";
import Child from "./Child";
import Button from "./Button";

function Greetings({ value, name, sirname }) {
  console.log("value:", value);
  console.log("Name:", name);
  return (
    <Fragment>
      <div>1</div>
      <div>2</div>
      <div>3</div>
      <div>4</div>
      <div>{value}</div>
      Name: <span>{name}</span>
      <br />
      SirName: <span>{sirname}</span>
      <hr />
      <h2>Child Component</h2>
      <Child value={value} name={name} />
      <hr />
      <h2>Another Child Component</h2>
      {/* <Button collegeName="Pandav College" /> */}
    </Fragment>
  );
}
export default Greetings;
