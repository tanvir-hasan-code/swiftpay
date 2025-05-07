import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from '../Components/Home/Home'
import Bills from "../Components/Bills/Bills";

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
				path: "/*",
				element:<p className="font-bold text-2xl text-center my-44">Page Not Found 404</p>
			}
		]
	}
])

export default router;