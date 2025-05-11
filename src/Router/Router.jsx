import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from '../Components/Home/Home'
import Bills from "../Components/Bills/Bills";
import Register from "../Components/signInOrSignUp/Register/Register";
import Profile from "../Pages/Profile/Profile";
import ForgetPassword from "../Components/signInOrSignUp/ForgetPassword/ForgetPassword";
import Login from '../Components/signInOrSignUp/Login/Login'
import PrivateRoutes from "../Layouts/PrivateRoutes/PrivateRoutes";
import UpdateProfile from "../Pages/Profile/UpdateProfile";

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
				path: "/*",
				element:<p className="font-bold text-2xl text-center my-44">Page Not Found 404</p>
			}
		]
	}
])

export default router;