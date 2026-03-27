import "./App.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import Categories from "./pages/Categories";
// مؤقتًا من مشروعك القديم (هتشلهم بعدين)
import Students from "./pages/Students";
import Group from "./pages/Group";
import GroupDetails from "./pages/GroupDetails";
import SessionDetails from "./pages/SessionDetails";
import Sessions from "./pages/Sessions";
import Product from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login خارج الـ Layout */}
        <Route path="/login" element={<Login />} />

        {/* كل الموقع محمي للأدمن */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Categories />} />
          <Route path="products" element={<Product />} />
          <Route path="products/:id" element={<ProductDetails />} />
          {/* pages مؤقتة */}
          <Route path="students" element={<Students />} />
          <Route path="group" element={<Group />} />
          <Route path="group/:id" element={<GroupDetails />} />
          <Route path="sessions" element={<Sessions />} />
          <Route path="session/:id" element={<SessionDetails />} />
        </Route>

        {/* أي مسار غلط */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
