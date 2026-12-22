import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [emial, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(emial, password);
    console.log("Hello");
    handleLogin(emial, password);
    setEmail("");
    setPassword("");
  };
  return (
    <>
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="border-2 rounded-xl border-emerald-600 p-20">
          <form
            className="flex flex-col items-center justify-center"
            onSubmit={(e) => submitHandler(e)}
          >
            <input
              required
              className="border-2 border-emerald-600 rounded-full px-4 py-3 text-xl outline-none bg-transparent placeholder:text-gray-400"
              type="email"
              placeholder="Enter your email"
              value={emial}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              required
              className="border-2 border-emerald-600 rounded-full px-4 py-3 text-xl outline-none bg-transparent placeholder:text-gray-400 mt-3"
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="mt-5 bg-emerald-600 rounded-full px-4 py-3 text-xl text-white outline-none">
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
