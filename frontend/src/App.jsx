
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  Outlet,
} from "react-router-dom";

// WEBSITE COMPONENTS
import Navbar from "./Pages/Navbar";
import Footer from "./Pages/Footer";
import WhatsApp from "./Pages/WhatsApp";

// WEBSITE PAGES
import Home from "./Pages/Home";
import About from "./Pages/AboutMe";
import WhatIDo from "./Pages/WhatIDo";
import Services from "./Pages/Services";
import Blog from "./Pages/Blog";
import BlogDetails from "./Pages/BlogDetails";
import Contact from "./Pages/Contact";
import Donation from "./Pages/Donation";

// AUTH PAGES
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Profile from "./Pages/Profile";
import ForgotPassword from "./Pages/ForgotPassword";
import ResetPassword from "./Pages/ResetPassword";
import MyDonations from "./Pages/MyDonations";

// ADMIN PAGES
import AdminLogin from "./Admin/AdminLogin";
import AdminLayout from "./Admin/AdminLayout";
import Dashboard from "./Admin/Dashboard";
import Blogs from "./Admin/Blogs";
import Contacts from "./Admin/Contacts";
import BlogCreate from "./Admin/BlogCreate";
import AdminProfile from "./Admin/Profile";
import AdminSettings from "./Admin/Settings";
import EditBlog from "./Admin/EditBlog";
import Donations from "./Admin/Donations";

// USER AUTH
function getUserAuth() {
  const token =
    localStorage.getItem("auth_token") ||
    localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(
      localStorage.getItem("auth_user") ||
      localStorage.getItem("user") ||
      "null"
    );
  } catch {
    user = null;
  }

  return { token, user };
}

// ADMIN AUTH
function getAdminAuth() {
  const token = localStorage.getItem("adminToken");

  let user = null;

  try {
    user = JSON.parse(
      localStorage.getItem("adminUser") || "null"
    );
  } catch {
    user = null;
  }

  return { token, user };
}

// PROTECTED USER
function ProtectedUser({ children }) {
  const { token, user } = getUserAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children;
}

// PROTECTED ADMIN
function ProtectedAdmin({ children }) {
  const { token, user } = getAdminAuth();

  if (!token || !user || user.role !== "admin") {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");

    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

// ADMIN LOGIN ROUTE
function AdminLoginRoute() {
  const { token, user } = getAdminAuth();

  if (token && user?.role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <AdminLogin />;
}

// WEBSITE LAYOUT
function WebsiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
      <WhatsApp />
    </div>
  );
}

// HOME PAGE SECTIONS
function HomePage() {
  return (
    <>
      <Home />
      <About />
      <WhatIDo />
      <Services />
      <Blog />
      <Contact />
    </>
  );
}

// MAIN APP
export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* WEBSITE ROUTES */}
        <Route element={<WebsiteLayout />}>

          {/* HOME */}
          <Route path="/" element={<HomePage />} />

          {/* ABOUT */}
          <Route path="/about" element={<About />} />

          {/* WHAT I DO */}
          <Route path="/what-i-do" element={<WhatIDo />} />

          {/* SERVICES */}
          <Route path="/services" element={<Services />} />

          {/* BLOG */}
          <Route path="/blog" element={<Blog />} />

          {/* BLOG DETAILS */}
          <Route path="/blog/:slug" element={<BlogDetails />} />

          {/* CONTACT */}
          <Route path="/contact" element={<Contact />} />

          {/* DONATION */}
          <Route path="/donation" element={<Donation />} />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="flex min-h-[60vh] flex-col items-center justify-center px-6">
                <h1 className="text-6xl font-bold text-[#0A3D6F]">
                  404
                </h1>

                <p className="mt-3 text-gray-500">
                  Page Not Found
                </p>

                <Link
                  to="/"
                  className="mt-6 rounded-lg bg-[#0A3D6F] px-6 py-3 text-white transition hover:bg-[#071F38]"
                >
                  Back to Home
                </Link>
              </div>
            }
          />
        </Route>

        {/* AUTH ROUTES */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/my-donations"
          element={
            <ProtectedUser>
              <MyDonations />
            </ProtectedUser>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedUser>
              <Profile />
            </ProtectedUser>
          }
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/reset-password/:token"
          element={<ResetPassword />}
        />

        {/* ADMIN LOGIN */}
        <Route
          path="/admin/login"
          element={<AdminLoginRoute />}
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <ProtectedAdmin>
              <AdminLayout />
            </ProtectedAdmin>
          }
        >
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="blogs/create" element={<BlogCreate />} />
          <Route path="blogs/edit/:id" element={<EditBlog />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="donations" element={<Donations />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
