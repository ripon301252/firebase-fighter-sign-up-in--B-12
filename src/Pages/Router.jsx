import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./Home";
import About from "./About";
import Profile from "./Profile";
import SignUp from "./SignUp";
import SignIn from "./SignIn";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                path: '/',
                Component: Home,
            },
            {
                path: '/about',
                Component: About,
            },
            {
                path: '/profile',
                Component: Profile,
            },
            {
                path: '/signUp',
                Component: SignUp,
            },
            {
                path: '/signin',
                Component: SignIn,
            },
        ]
    }
])