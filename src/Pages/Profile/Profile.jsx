import React, { use } from "react";
import { AuthContext } from "../../firebaseAuth/AuthContext";
import { MdVerified } from "react-icons/md";
import { IoIosWarning } from "react-icons/io";
import { FaPen } from "react-icons/fa";

const Profile = () => {
  const { user } = use(AuthContext);
  console.log(user);

  const displayName = user?.displayName || "Anonymous";
  const email = user?.email || "No Email";
  const emailVerified = user?.emailVerified || false;
  const photoURL = user?.photoURL || "No-Photo";

  return (
    <div className="flex justify-center bg-base-300 min-h-screen ">
      <div className="p-32 space-y-5  bg-base-100 border border-green-500 h-fit my-auto  rounded-2xl shadow-2xl">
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
			  <button className="btn btn-success flex mx-auto"><FaPen/> Edit Profile</button>
      </div>
    </div>
  );
};

export default Profile;
