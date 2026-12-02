import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { useActionState } from "react";

function App() {

const hundlesubmit= async (prev, formdata)=>{
  let name= formdata.get('name');

  let  password= formdata.get('password');
  console.log("hello",name, password);
  await new Promise(res=>setTimeout(res,2000));
}
const[data,action,pending]=useActionState(hundlesubmit,undefined)
  return (
    <>
      <h1>use ActionState</h1>
      <form action={action}>
        <input type="text" name="name" placeholder="enter your name" />
        <br />
        <br />
        <input
          type="password"
          name="password"
          placeholder="enter your password"
        />

        <br />
        <br />

        <button disabled={pending}>submit</button>
      </form>
    </>
  );
}

export default App;
