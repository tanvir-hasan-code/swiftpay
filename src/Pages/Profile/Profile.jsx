import React, { use } from "react";
import { AuthContext } from "../../firebaseAuth/AuthContext";
import { MdVerified } from "react-icons/md";
import { IoIosWarning } from "react-icons/io";
import { FaPen } from "react-icons/fa";
import { CiWarning } from "react-icons/ci";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router";

const Profile = () => {
  const { user, verifiedEmail } = use(AuthContext);

  const displayName = user?.displayName || "Anonymous";
  const email = user?.email || "No Email";
  const emailVerified = user?.emailVerified || false;
  const photoURL = user?.photoURL || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";

  const handleVerifiedEmail = () => {
    verifiedEmail()
      .then(() => {
        toast("Email verification sent!");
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
    <div className="flex justify-center bg-base-300 min-h-screen ">
      <div className="p-18 md:p-24 lg:p-32 space-y-5  bg-base-100 border border-green-500 h-fit my-auto  rounded-2xl shadow-2xl">
        <div className="flex justify-center">
          <div className="avatar avatar-online">
            <div className="ring-primary ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2">
              <img src={photoURL} />
            </div>
          </div>
        </div>
        {/* User information */}
        <div>
          <h1 className="font-semibold text-center text-xl">{displayName}</h1>
          <p className="text-blue-500 text-center flex items-center gap-2">
            {email}{" "}
            {emailVerified ? (
              <MdVerified />
            ) : (
              <span className="text-red-500">
                <IoIosWarning />
              </span>
            )}
          </p>
        </div>
        {emailVerified ? (
          <Link to={'/profile/update'} className="btn btn-success w-fit flex mx-auto">
            <FaPen /> Edit Profile
          </Link>
        ) : (
          <button onClick={handleVerifiedEmail} className="btn btn-warning">
            <CiWarning /> Verified Your Email
          </button>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default Profile;
