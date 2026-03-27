import { useSelector, useDispatch } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
 
export default function ProtectedRoute({ children }) {
    const { token, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const location = useLocation();

    // مش مسجل
    if (!token) return <Navigate to="/login" state={{ from: location }} replace />;

    // token موجود بس user لسه مش جاهز
    if (!user) return null; // أو Spinner

    // لو مش admin
    if (user.role !== "admin") {
        dispatch(logout());
        return <Navigate to="/login" replace />;
    }

    return children;
}
