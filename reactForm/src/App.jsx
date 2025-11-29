import "./App.css";
import React, { useState } from "react";

function App() {
  // const [firstName, setFirstName] = useState("");
  // const [lastName, setLastName] = useState("");

  // const changeFirstNameHandler = (event) => {
  //   setFirstName(event.target.value);
  // };

  // const changeLastNameHandler = (event) => {
  //   setLastName(event.target.value);
  // };

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    comments: "",
    ready: false,
    mode: "",
    favCar: ""
  });

  //console.log(formData);
  const changeHandler = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData(prevFormData => {
      return {
        ...prevFormData,
        [name]: type === "checkbox" ? checked : value
      };
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Form submitted:", formData);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text"
        placeholder="Enter your first name"
        name="firstName"
        onChange={changeHandler}
        value={formData.firstName}
        />

        <br /> <br />

        <input type="text"
        placeholder="Enter your last name"
        name="lastName"
        onChange={changeHandler}
        value={formData.lastName}
        />

        <br /> <br />

        <input type="email"
        name="email"
        placeholder="Enter your email"
        onChange={changeHandler}
        value={formData.email}
        />

        <br /> <br />
        <textarea name="comments"
        placeholder="Enter your comments"
        onChange={changeHandler}
        value={formData.comments}
        ></textarea>

        <br /> <br />
        <input type="checkbox"
        name="ready"
        onChange={changeHandler}
        id="ready"
        checked={formData.ready}
        />
        <label htmlFor="ready">Are you ready?</label>

        <br /> <br />
        <input 
        type="radio" 
        name="mode" 
        id="online" 
        value="online"
        onChange={changeHandler}
        checked={formData.mode === "online"}
        />
        <label htmlFor="online">Online</label>

        <br /> <br />
        <input 
        type="radio" 
        name="mode" 
        id="offline" 
        value="offline"
        onChange={changeHandler}
        checked={formData.mode === "offline"}
        />
        <label htmlFor="offline">Offline</label>

        <br /> <br />

        <select name="favCar" id="favCar" onChange={changeHandler} value={formData.favCar}>
          <option value="volvo">Volvo</option>
          <option value="saab">Saab</option>
          <option value="mercedes">Mercedes</option>
          <option value="audi">Audi</option>
          <option value="bmw">BMW</option>
          <option value="tesla">Tesla</option>
          <option value="toyota">Toyota</option>
          <option value="ford">Ford</option>
          <option value="chevrolet">Chevrolet</option>
          <option value="honda">Honda</option>
          <option value="nissan">Nissan</option>
          <option value="hyundai">Hyundai</option>
          <option value="kia">Kia</option>
          <option value="mazda">Mazda</option>
          <option value="subaru">Subaru</option>
          <option value="volkswagen">Volkswagen</option>
          <option value="porsche">Porsche</option>
          <option value="jaguar">Jaguar</option>
          <option value="land-rover">Land Rover</option>
          <option value="fiat">Fiat</option>
          <option value="peugeot">Peugeot</option>
          <option value="renault">Renault</option>
          <option value="opel">Opel</option>
          <option value="skoda">Skoda</option>
          <option value="seat">Seat</option>
          <option value="mitsubishi">Mitsubishi</option>
          <option value="suzuki">Suzuki</option>
        </select>

        <br /> <br />
        <button type="submit">Submit</button>

      </form>
    </div>
  );
}

export default App;
