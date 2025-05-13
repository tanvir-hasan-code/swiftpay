import { updateProfile } from "firebase/auth";
import React, { useState } from "react";
import { MdSystemUpdate } from "react-icons/md";
import { auth } from "../../firebase/firebase.configs";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router";

const UpdateProfile = () => {
	const [error, setError] = useState('')
	const navigate = useNavigate();

	const handleUpdateInfo = (e) => {
		e.preventDefault()
		setError('')


		const name = e.target.name.value;
		const photoURL = e.target.photo.value;

		if (!name) {
			if (!photoURL) {
			return	toast.error('Please Enter Your Valid Information')
			}
		}

		updateProfile(auth.currentUser, {
			displayName: name,
			photoURL: photoURL
		}).then(() => {
			toast('Profile Updated Successfully!');
			navigate('/profile')
			window.location.reload();
		}).catch(error => {
			toast('Profile Update Failed')
			setError(error.message)
		})
	}

  return (
    <div className="min-h-screen bg-base-300 flex flex-col justify-center items-center">
		  <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
			  <h1 className="font-semibold text-center text-2xl my-2 md:my-4">Update Profile</h1>
          <form onSubmit={handleUpdateInfo} className="fieldset">
            <label className="label">Your Full Name</label>
            <input name="name" type="text" className="input" placeholder="Name" />
            <label className="label">Your PhotoURL</label>
					  <input name="photo" type="text" className="input" placeholder="PhotoURL" />
					  {error && <p className="text-red-500">{error}</p>}
            <button className="btn btn-neutral mt-4">Update Now <MdSystemUpdate/></button>
          </form>
        </div>
		  </div>
		  <ToastContainer/>
    </div>
  );
};

export default UpdateProfile;
