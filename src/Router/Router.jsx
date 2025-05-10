import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from '../Components/Home/Home'
import Bills from "../Components/Bills/Bills";
import Login from "../Components/SignInOrSignUp/Login/Login";
import Register from "../Components/SignInOrSignUp/Register/Register";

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
				Component: Bills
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
				path: "/*",
				element:<p className="font-bold text-2xl text-center my-44">Page Not Found 404</p>
			}
		]
	}
])

export default router;