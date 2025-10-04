// router.ts
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Movie from "./Components/Movie";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/movie/:id", element: <Movie /> },
]);

export default router;
