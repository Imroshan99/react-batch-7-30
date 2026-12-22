const Child = (props) => {
  console.log(props, "inside child ===>");
  return (
    <>
      Name:<span>{props.name}</span>
      <br />
      Value:<span>{props.value}</span>
    </>
  );
};
export default Child;
