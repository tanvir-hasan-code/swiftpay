import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../../firebaseAuth/AuthContext";
import { toast, ToastContainer } from "react-toastify";
import { updateProfile } from "firebase/auth";

const Register = () => {
  const { createUser, signInGoogle } = useContext(AuthContext);
  const [error, setError] = useState('')
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state || '/';

  const handleRegisterForm = (e) => {
    e.preventDefault();
    setError('')
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateProfile(user, {
          displayName: name,
          photoURL: photo
        }).then(() => {
          toast('Registration Successfully!')
          
          setTimeout(() => {
            navigate(from)
            window.location.reload();
          }, 2000)
        }).catch(error => {
          toast.error('Profile Update Failed')
          setError(error.message);
        })
      })
      .catch((error) => setError(error.message));
  };
  const handleSignInGoogle = () => {
    signInGoogle().then(result => {
      console.log(result)
      toast('Registration   Successfully!')
      setTimeout(() => {
        navigate(from)
        window.location.reload();
      }, 2000)
    }
    ).catch((error) => setError(error.message));
  }

  return (
    <div className="hero bg-base-200 min-h-screen ">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl lg:text-4xl font-bold text-center">
            Please Register
          </h1>
          <form onSubmit={handleRegisterForm} className="fieldset">
            <label className="label">Name</label>
            <input name="name" type="text" className="input" placeholder="Name" required />
            <label className="label">PhotoURL</label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="PhotoURL"
              required
            />
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
              required
            />
            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              required
              placeholder="Password"
              minLength="6"
              pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}"
              title="Must be more than 6 characters, including number, lowercase letter, uppercase letter"
            />
            {error && (
            <p className="text-red-500 text-center mb-4">{error}</p>
          )}
            <button className="btn bg-green-400 text-white font-bold mt-4">
              Register
            </button>
          </form>
          <p>
            Already have an account? Please{" "}
            <Link
              className="font-semibold text-blue-400 underline"
              to={"/login"}
            >
              Login
            </Link>
          </p>
        </div>
        <button onClick={handleSignInGoogle} className="btn bg-white mx-20 mb-5 text-black border-[#e5e5e5]">
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Continue to Google
        </button>
      </div>
      <ToastContainer/>
    </div>
  );
};

export default Register;
