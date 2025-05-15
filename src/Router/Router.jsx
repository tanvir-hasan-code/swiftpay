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
				element: <div className="card min-h-screen flex items-center justify-center space-y-4">
					<p className="font-bold text-2xl text-center">Page Not Found 404</p>
					<span><Link className="btn btn-primary mx-auto flex w-fit" to={'/'}><IoMdArrowRoundBack /> Go To Home </Link>
					<Link className="btn btn-primary mx-auto flex w-fit" to={'/'}><IoMdArrowRoundBack/> Go Back </Link>
					</span>
				</div>
			}
		]
	}
])

export default router;