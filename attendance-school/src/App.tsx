import { useState } from "react";
import { AuthProvider } from "./app/context/AuthContext";
import { RouterProvider } from "react-router";
import { router } from "./app/router";

function App() {
  console.log("cek");

  return (
    <>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </>
  );
}

export default App;
