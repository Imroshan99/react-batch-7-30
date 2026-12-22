import Child from "./Child";

function Father(props) {
  console.log("===>", props);
  return (
    <>
      <div>Name: {props.name}</div>
      <Child name={props.name} />
    </>
  );
}

export default Father;
