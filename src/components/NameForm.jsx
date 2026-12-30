import { useState } from "react";

function NameForm() {
  const [form, setForm] = useState({
    email: "",
    name: "",
    password: "",
    gender: "",
    city: "",
    address: "",
  });

  const submitHandler = (e) => {
    e.preventDefault(); // stop page to reload
    console.log("submit", name);
    //DataBase with the help API    // POST API
  };

  const handleChange = (e) => {
    // e.target.value
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <form onSubmit={submitHandler} className="mt-3 p-3 m-3 text-center">
        <input name="name" placeholder="Your Name" onChange={handleChange} />
        <input name="email" placeholder="Your email" onChange={handleChange} />
        <button type="submit">Submit</button>
        <br />
        {form.name + " " + form.email}
      </form>
    </>
  );
}

export default NameForm;
