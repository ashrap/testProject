"use client"; // MUST be the first line of the file

import { useState } from "react";
//import {user} from '@/app/api/register/route'

export default function Home() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [message, setMessage] = useState("");

  const registerUser = async () => {
    console.log("Button clicked!"); // <-- test if it triggers
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age: Number(age) }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(`User registered! ID: ${data.id}`);
        setName("");
        setAge("");
      } else {
        setMessage(`Error: ${data.error}`);
      }
    } catch (err) {
      setMessage("Error: Could not reach server.");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Register User</h1>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <button onClick={registerUser}>Register</button>
      {message && <p>{message}</p>}
    </div>
  );
}
