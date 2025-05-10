import React from "react";
import { Link } from "react-router";

const Login = () => {

	const handleLoginForm = e => {
		e.preventDefault()
	}


  return (
    <div className="hero bg-base-200 min-h-screen ">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl lg:text-4xl font-bold text-center">
            Please Login
          </h1>
          <form onSubmit={handleLoginForm} className="fieldset">
            <label className="label">Email</label>
            <input type="email" className="input" placeholder="Email" />
            <label className="label">Password</label>
            <input type="password" className="input" placeholder="Password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn bg-green-400 text-white font-bold mt-4">Login</button>
          </form>
          <p>
		  Don’t have an account? Please {" "}
            <Link
              className="font-semibold text-blue-400 underline"
              to={"/register"}
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
