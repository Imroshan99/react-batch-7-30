function Welcome() {
  const name = "Sir";
  const year = 2026;
  return (
    <>
      <h1> Hello, {name} </h1>
      <p style={{ color: "purple" }}> Next year {year + 1}</p>
      <img src="icons.svg" />
    </>
  );
}
export default Welcome;
