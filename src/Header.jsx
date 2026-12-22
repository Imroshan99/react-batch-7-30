export default function Header() {
  console.log("Header component rendered");
  console.log("Roshan: xyz");
  console.log("Rohan: xyz");
  console.log("Sanjana: xyz");

  function getSubjectName(e) {
    alert(e.target.value);
  }

  const handleSubmit = () => {
    alert("Submitted successfully...");
  };
  return (
    <>
      <h2>Header</h2>
      <button title="Roshan's Button Roshan's Button Roshan's Button" onClick={handleSubmit}>
        Submit
      </button>
    </>
  );
}
