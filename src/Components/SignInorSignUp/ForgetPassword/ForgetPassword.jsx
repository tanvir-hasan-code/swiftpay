import React, { use } from "react";
import { IoIosSend } from "react-icons/io";
import { AuthContext } from "../../../firebaseAuth/AuthContext";
import { toast, ToastContainer } from "react-toastify";

const ForgetPassword = () => {
  const { forgetPassword } = use(AuthContext);

  const handleForgetPassword = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    forgetPassword(email)
      .then(() => {
        toast("Password Reset Email sent!");
      })
      .catch((error) => {
        if (error.code === "auth/too-many-requests") {
          toast.error("Too many requests. Please try again later.");
        } else {
          toast.error("Failed to send verification email.");
        }
        console.error(error);
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen ">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-center font-semibold text-xl">
            Forgot your password? Enter your email to receive a reset link.
          </h1>
          <h1 className="text-3xl lg:text-4xl font-bold text-center">
            <form onSubmit={handleForgetPassword} className="space-y-4 mt-5">
              <label className="input validator">
                <svg
                  className="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </g>
                </svg>
                <input
                  name="email"
                  type="email"
                  placeholder="mail@site.com"
                  required
                />
              </label>
              <div className="validator-hint hidden">
                Enter valid email address
              </div>
              <button className="text-xl btn btn-primary">
                Get Reset Link <IoIosSend />
              </button>
            </form>
          </h1>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ForgetPassword;
