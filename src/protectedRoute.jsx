import { useLocation, Navigate, Outlet } from "react-router-dom";
import { useMemo } from "react";
import { useAuth } from "./hooks/authController";


const ProtectedRoute = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const { user, flattenMenu, loading } = useAuth();

  // Routes that are protected but not shown in menu
  const extraAllowedRoutes = [
    // Coordinator extra routes
    "/academic-coordinator/profile",
    "/teacher/profile",
    "/academic-coordinator/syllabus/add_syllabus",
    "/academic-coordinator/syllabus/add_chapter",
    "/academic-coordinator/syllabus/edit_syllabus",
    "/Qa/clone_coordinator",


  ];

  const hasAccess = useMemo(() => {
    if (!flattenMenu || flattenMenu.length === 0) return false;

    // Check if current route matches any menu item
    const inMenu = flattenMenu.some(menuItem => menuItem.route === currentPath);

    // Check if current route is in extra allowed list
    const inExtra = extraAllowedRoutes.some(route =>
      matchRoute(route, currentPath)
    );

    return inMenu || inExtra;
  }, [flattenMenu, currentPath]);

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(255, 255, 255, 0.7)",
          zIndex: 9999,
        }}
      >
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!flattenMenu || flattenMenu.length === 0) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <div className="spinner-border" role="status"></div>
      </div>
    );
  }

  if (!hasAccess) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

// Small helper to match routes with params + wildcards
function matchRoute(pattern, path) {
  // wildcard support (/academy/*)
  if (pattern.endsWith("/*")) {
    const base = pattern.replace("/*", "");
    return path.startsWith(base);
  }

  // param support (/skills/:id)
  if (pattern.includes(":")) {
    const regex = new RegExp("^" + pattern.replace(/:\w+/g, "[^/]+") + "$");
    return regex.test(path);
  }

  return pattern === path;
}

export default ProtectedRoute;
