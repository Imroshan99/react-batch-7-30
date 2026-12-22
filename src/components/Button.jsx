const Button = (props) => {
  console.log("rrrrrrrr", props);

  function handleClick(name, city, dept) {
    console.log("------ cityyyyy", city);
    alert(`${name} At ${city} ${dept}`);
  }
  return (
    <button
      style={{ color: "red" }}
      onClick={() => handleClick(props?.collegeData.name, "Nagpur", "MCA")}
    >
      Say Hi {props.collegeData.name}
    </button>
  );
};

export default Button;
