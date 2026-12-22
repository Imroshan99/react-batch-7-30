import Button from "./components/Button";
import Greetings from "./components/Greetings";

function App() {
  const number = 5;
  const college = { name: "Suryodaya college", department: "MCA" };

  return (
    <>
      <Greetings value={number} name="Roshan" sirname="Tambe" />
      <hr />
      <h2> Main Button component</h2>
      <Button collegeData={college} />
    </>
  );
}

export default App;
