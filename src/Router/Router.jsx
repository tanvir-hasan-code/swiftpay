import { createBrowserRouter, Link } from "react-router";
import Root from "../Root/Root";
import Home from '../Components/Home/Home'
import Bills from "../Components/Bills/Bills";
import Register from "../Components/signInOrSignUp/Register/Register";
import Profile from "../Pages/Profile/Profile";
import ForgetPassword from "../Components/signInOrSignUp/ForgetPassword/ForgetPassword";
import Login from '../Components/signInOrSignUp/Login/Login'
import PrivateRoutes from "../Layouts/PrivateRoutes/PrivateRoutes";
import UpdateProfile from "../Pages/Profile/UpdateProfile";
import { IoMdArrowRoundBack } from "react-icons/io";
import SeeDetailsCard from "../Components/Bills/SeeDetailsCard/seeDetailsCard";
import Error from "../Pages/Error/Error";
 

const router = createBrowserRouter([
	{
		path: '/',
		Component: Root,
		children: [
			{
				index: true, 
				Component: Home
			},
			{
				path: '/bills',
				element: <PrivateRoutes><Bills/></PrivateRoutes>
			},
			{
				path: '/login',
				Component: Login
			},
			{
				path: '/register',
				Component: Register
			},
			{
				path: '/profile',
				element: <PrivateRoutes><Profile/></PrivateRoutes>
			},
			{
				path: '/login/resetpassword',
				Component: ForgetPassword
			},
			{
				path: '/profile/update',
				element: <PrivateRoutes><UpdateProfile/></PrivateRoutes>
			},
			{
				path: '/bill-details/:id',
				element: <PrivateRoutes><SeeDetailsCard/></PrivateRoutes>
			},
			{
				path: "/*",
				Component: Error
			}
		]
	}
])

export default router;