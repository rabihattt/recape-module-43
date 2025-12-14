import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./components/Root/Root.jsx";
import Home from "./components/Header/Home/Home.jsx";
import Mobiles from "./components/Mobiles/Mobiles.jsx";
import Laptops from "./components/Laptops/Laptops.jsx";
import User from "./components/Users/User.jsx";
import User2 from "./components/User2/User2.jsx";
import Userdetails from "./components/UserDetails/Userdetails.jsx";
import Posts from "./components/Footer/Post/Posts.jsx";
import Postdetails from "./components/Footer/Post/Postdetails.jsx";

const userdata = async () => {
  const userpromise = await fetch("https://jsonplaceholder.typicode.com/users");
  return userpromise.json();
};
const user2 = userdata();

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, Component: Home },
      { path: "mobiles", Component: Mobiles },
      { path: "laptops", Component: Laptops },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: User,
      },
      {
        path: "users2",
        element: (
          <Suspense fallback={<p>loading....</p>}>
            <User2 user2={user2}></User2>
          </Suspense>
        ),
      },
      {
        path: "users/:userid",
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userid}`),
        
        Component: Userdetails,
      },
      {
        path: 'posts',
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Posts
      },
      {
        path: 'posts/:postid',
        loader: ({params})=> fetch(`https://jsonplaceholder.typicode.com/posts/${params.postid}`),
        Component: Postdetails
      },
      // {
      //   path: '*',
      //   element: <h1>Not Found : 404 Gateway</h1>
      // }
    ],
    
  },
  {
        path: '*',
        element: <h1>Not Found : 404 Gateway</h1>
      }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
