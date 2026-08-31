import {createBrowserRouter} from "react-router";
import Login from "./features/Authentication/pages/Login.jsx";
import Register from "./features/Authentication/pages/Register.jsx";
import Protected from "./features/Authentication/components/protected.jsx";
import Home from "./features/interview/pages/Home.jsx";
import Interview from "./features/interview/pages/Interview.jsx";


export const router = createBrowserRouter([
    {
        path:"/login",
        element:<Login />
    },
    {
        path:"/register",
        element:<Register />
    },{
        path:"/",
        element:<Protected><Home /></Protected>
    },
    {
        path:"/interview/:interviewId",
        element:<Protected><Interview /></Protected>
    }
])