import {
    Button,
    TextField,
    Box,
    Typography,
    Container,
    Paper,
    InputAdornment,
    CircularProgress,
    Alert,
    IconButton,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTheme } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { login } from "../features/auth/authAction";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import SchoolIcon from "@mui/icons-material/School";
import { validateLogin } from "../utils/validation/loginValidation";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { clearLoginErrors, logout } from "../features/auth/authSlice";

export default function Login() {
    const theme = useTheme();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const { token, user, loadingLogIn, errorLogIn, errorLogInNetWork, errorLogInPassword, errorLogInEmail } =
        useSelector((state) => state.auth);

    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState({ email: "", password: "" });

    const [errorEmailFront, setErrorEmailFront] = useState(null);
    const [errorPassFront, setErrorPassFront] = useState(null);

    const [adminError, setAdminError] = useState(null);

    const handleTogglePassword = () => setShowPassword((p) => !p);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });

        dispatch(clearLoginErrors());
        setErrorEmailFront(null);
        setErrorPassFront(null);
        setAdminError(null);
    };

    // ✅ لو already logged in AND admin -> روح للـ dashboard
    useEffect(() => {
        if (token && user?.role === "admin") {
            const from = location.state?.from?.pathname || "/";
            navigate(from, { replace: true });
        }

        // لو token موجود بس مش admin (توكن قديم مثلاً) -> logout
        if (token && user && user.role !== "admin") {
            dispatch(logout());
            setAdminError("Admins only.");
        }
    }, [token, user, navigate, location.state, dispatch]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const errors = validateLogin(form);
        if (errors) {
            errors.forEach((err) => {
                if (err.path === "email") setErrorEmailFront(err.message);
                if (err.path === "password") setErrorPassFront(err.message);
            });
            return;
        }

        const res = await dispatch(login(form));

        // ✅ لو rejected: الرسائل بتطلع من slice
        if (res.type.endsWith("/rejected")) return;

        // ✅ لو fulfilled: slice بيحفظ token+user
        // بس لو مش admin، امنعه فورًا
        const role = res.payload?.user?.role; // لو السيرفر بيرجع user
        // لو السيرفر مش بيرجع user، هنسيبها للـ user decoded في state (useEffect فوق)

        if (role && role !== "admin") {
            dispatch(logout());
            setAdminError("Admins only.");
            return;
        }
    };

    // Errors sources for fields
    const emailErr = errorLogInEmail || errorEmailFront;
    const passErr = errorLogInPassword || errorPassFront;

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background:
                    theme.palette.mode === "light"
                        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                        : "linear-gradient(135deg, #333 0%, #555 100%)",
                py: 2,
            }}
        >
            <Container maxWidth="sm">
                <Paper
                    elevation={10}
                    sx={{
                        borderRadius: 4,
                        p: 4,
                        background: theme.palette.background.paper,
                        backdropFilter: "blur(10px)",
                    }}
                >
                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 4 }}>
                        <Box
                            sx={{
                                background: theme.palette.primary.main,
                                borderRadius: "50%",
                                p: 2,
                                mb: 2,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <SchoolIcon sx={{ fontSize: 40, color: theme.palette.primary.contrastText }} />
                        </Box>

                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 700,
                                background: theme.palette.primary.main,
                                backgroundClip: "text",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                mb: 1,
                            }}
                        >
                            Admin Panel
                        </Typography>

                        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
                            Sign in with your admin account
                        </Typography>
                    </Box>

                    {(errorLogIn || errorLogInNetWork || adminError) && (
                        <Box sx={{ mb: 3 }}>
                            {adminError && <Alert severity="error" sx={{ borderRadius: 2, mb: 1 }}>{adminError}</Alert>}
                            {errorLogIn && <Alert severity="error" sx={{ borderRadius: 2, mb: 1 }}>{errorLogIn}</Alert>}
                            {errorLogInNetWork && <Alert severity="error" sx={{ borderRadius: 2 }}>{errorLogInNetWork}</Alert>}
                        </Box>
                    )}

                    <form onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            label="Email Address"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            margin="normal"
                            variant="outlined"
                            required
                            error={!!emailErr}
                            helperText={emailErr || " "}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailIcon sx={{ color: theme.palette.primary.main, mr: 1 }} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 2,
                                    "&:hover fieldset": { borderColor: theme.palette.primary.main },
                                    "&.Mui-focused fieldset": { borderColor: theme.palette.primary.main },
                                },
                            }}
                        />

                        <TextField
                            fullWidth
                            label="Password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            value={form.password}
                            onChange={handleChange}
                            margin="normal"
                            variant="outlined"
                            required
                            error={!!passErr}
                            helperText={passErr || " "}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockIcon sx={{ color: theme.palette.primary.main, mr: 1 }} />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={handleTogglePassword} edge="end">
                                            {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 2,
                                    "&:hover fieldset": { borderColor: theme.palette.primary.main },
                                    "&.Mui-focused fieldset": { borderColor: theme.palette.primary.main },
                                },
                            }}
                        />

                        <Button
                            fullWidth
                            variant="contained"
                            type="submit"
                            disabled={loadingLogIn}
                            sx={{
                                mt: 3,
                                py: 1.5,
                                fontSize: "1rem",
                                fontWeight: 600,
                                borderRadius: 2,
                                background: theme.palette.primary.main,
                                boxShadow: "0 8px 16px rgba(102, 126, 234, 0.3)",
                                "&:hover": {
                                    transform: loadingLogIn ? "none" : "translateY(-2px)",
                                    boxShadow: loadingLogIn
                                        ? "0 8px 16px rgba(102, 126, 234, 0.3)"
                                        : "0 12px 24px rgba(102, 126, 234, 0.4)",
                                },
                            }}
                        >
                            {loadingLogIn ? <CircularProgress size={24} sx={{ color: "white" }} /> : "Sign In"}
                        </Button>
                    </form>

                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", mt: 3 }}>
                        Secure admin login
                    </Typography>
                </Paper>
            </Container>
        </Box>
    );
}
