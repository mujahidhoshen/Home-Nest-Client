import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import RootLayout from "./components/layout/RootLayout.jsx";
import LoadingSpinner from "./components/ui/LoadingSpinner.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";

const AddProperty = lazy(() => import("./pages/AddProperty.jsx"));
const AllProperties = lazy(() => import("./pages/AllProperties.jsx"));
const Home = lazy(() => import("./pages/Home.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const MyProperties = lazy(() => import("./pages/MyProperties.jsx"));
const MyRatings = lazy(() => import("./pages/MyRatings.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));
const PropertyDetails = lazy(() => import("./pages/PropertyDetails.jsx"));
const Register = lazy(() => import("./pages/Register.jsx"));
const UpdateProperty = lazy(() => import("./pages/UpdateProperty.jsx"));

export default function App() {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading HomeNest" fullPage />}>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="/properties" element={<AllProperties />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/add-property"
            element={
              <ProtectedRoute>
                <AddProperty />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-properties"
            element={
              <ProtectedRoute>
                <MyProperties />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-ratings"
            element={
              <ProtectedRoute>
                <MyRatings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/properties/:id"
            element={
              <ProtectedRoute>
                <PropertyDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/update-property/:id"
            element={
              <ProtectedRoute>
                <UpdateProperty />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
