import {
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    IconButton,
    Stack,
    TextField,
    Tooltip,
    Typography
} from "@mui/material";
import React, { useState } from "react";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined"
import EditIcon from "@mui/icons-material/Edit";
import KeyboardReturnIcon from "@mui/icons-material/KeyboardReturn";
import SaveIcon from "@mui/icons-material/Save";
import { keyframes } from "@mui/material";
import { validateUpdateStudentAttendanceOrNote } from "../../../utils/validation/sessionsValidations";
import { getSession, toggleStudentAttendanceSession } from "../../../features/session/sessionAction";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import DynamicSnackbar from "../../alerts/DynamicSnackbar";
import { makeStateIsEmpitySession } from "../../../features/session/sessionSlice";
import { Alert, Collapse } from "@mui/material";
export default function BtnUpdateSessionAttendance({ student, Present, onSave }) {
    // =========================
    // Pulse animation for UI feedback
    // Used for buttons or elements to indicate a pending change
    // =========================
    const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 193, 7, 0.6);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(255, 193, 7, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 193, 7, 0);
  }
`;

    // =========================
    // Local component state
    // =========================
    const [formData, setFormData] = useState({
        studentId: student.studentId._id, // ID of the student being edited
        note: student.note || "",          // Note for the student
        toggleAttendance: undefined        // Whether attendance is being toggled (true/undefined)
    });

    const [open, setOpen] = useState(false);            // Dialog open state
    const [confirmToggle, setConfirmToggle] = useState(false); // Tracks if attendance toggle is confirmed
    const [errors, setErrors] = useState({});           // Validation errors object

    const { id } = useParams();                         // sessionId from URL
    const dispatch = useDispatch();                     // Redux dispatcher

    // =========================
    // Open the dialog
    // =========================
    const handleOpendailog = () => {
        setOpen(true);
    };

    // =========================
    // Close the dialog and reset errors/state
    // =========================
    const handleClosedailog = () => {
        setOpen(false);
        setErrors({});
        dispatch(makeStateIsEmpitySession()); // Reset any temporary session state in Redux
    };

    // =========================
    // Change note handler
    // Updates local formData and resets temporary Redux state
    // =========================
    const handleChangeNote = (e) => {
        dispatch(makeStateIsEmpitySession());
        setFormData(prev => ({
            ...prev,
            note: e.target.value
        }));
    };

    // =========================
    // Request attendance toggle
    // Marks that the student’s attendance will be changed
    // =========================
    const handleToggleAttendance = () => {
        setConfirmToggle(true);
        setFormData(prev => ({
            ...prev,
            toggleAttendance: true
        }));
        dispatch(makeStateIsEmpitySession());
    };

    // =========================
    // Undo attendance toggle
    // Reverts the toggleAttendance flag and resets confirmation
    // =========================
    const handleRetreatToggle = () => {
        setConfirmToggle(false);
        setFormData(prev => ({
            ...prev,
            toggleAttendance: undefined
        }));
        dispatch(makeStateIsEmpitySession());
    };

    // =========================
    // Redux state selectors
    // Tracks loading and error states for the toggle attendance API call
    // =========================
    const {
        loadingToggleStudentAttendanceSession,
        errorToggleStudentAttendanceSession,
        errorToggleStudentAttendanceSessionNetWork,
        errorToggleStudentToggleAttendance,
    } = useSelector((state) => state.session);

    // =========================
    // Save changes handler
    // Validates formData, dispatches API call, and refreshes session on success
    // =========================
    const handleSave = async () => {
        console.log("SEND TO API 👉", formData);

        // Frontend validation using Joi
        const validationErrors = validateUpdateStudentAttendanceOrNote(formData);
        if (validationErrors) {
            const errObj = {};
            validationErrors.forEach(err => errObj[err.path] = err.message); // Map errors by field
            console.log(errObj);
            setErrors(errObj);
            return;
        }

        // Dispatch API call to update attendance/note
        const res = await dispatch(toggleStudentAttendanceSession({ sessionId: id, formData }));
        console.log(res);

        // If update succeeds, refresh the session data
        if (
            res.type === 'session/toggleStudentAttendance/fulfilled' &&
            res.payload.message === "Student attendance/note updated successfully"
        ) {
            dispatch(getSession(id)); // Refresh session to reflect changes
        }
    };

    return (
        <>
            {/* // =========================
            // Error Alerts
            // ========================= */}
            {errorToggleStudentAttendanceSession && (
                <DynamicSnackbar type="error" message={errorToggleStudentAttendanceSession} />
            )}
            {errorToggleStudentAttendanceSessionNetWork && (
                <DynamicSnackbar type="error" message={errorToggleStudentAttendanceSessionNetWork} />
            )}
            {errorToggleStudentToggleAttendance && (
                <DynamicSnackbar type="error" message={errorToggleStudentToggleAttendance} />
            )}
            <Tooltip
                title={Present ? "Edit / Mark Absent" : "Edit / Mark Present"}
                arrow
            >
                <IconButton
                    onClick={handleOpendailog}
                    size="small"
                    sx={{
                        bgcolor: (theme) =>
                            theme.palette.mode === "dark"
                                ? theme.palette.grey[800]
                                : theme.palette.grey[100],
                        border: "1px solid",
                        borderColor: "divider",
                        transition: "all .2s ease",
                        color: Present ? "error.main" : "success.main",

                        "&:hover": {
                            bgcolor: Present ? "error.main" : "success.main",
                            color: "#fff",
                            transform: "scale(1.08)",
                            boxShadow: (theme) =>
                                theme.palette.mode === "dark"
                                    ? "0 0 0 3px rgba(255,255,255,0.1)"
                                    : "0 0 0 3px rgba(0,0,0,0.08)",
                        },
                    }}
                >
                    {Present ? (
                        <CancelOutlinedIcon fontSize="small" />
                    ) : (
                        <CheckCircleOutlineIcon fontSize="small" />
                    )}
                </IconButton>
            </Tooltip>

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="xs"
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        bgcolor: (theme) =>
                            theme.palette.mode === "dark"
                                ? theme.palette.grey[900]
                                : "#fff",
                    },
                }}
            >
                {/* ===== Header ===== */}
                <DialogTitle
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        fontWeight: 700,
                        pb: 1,
                    }}
                >
                    <EditIcon color="primary" />
                    Edit Attendance
                </DialogTitle>

                <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                    {/* Student Info */}
                    <Stack spacing={0.5}>
                        <Typography fontWeight={600}>
                            {student.studentId.name}
                        </Typography>

                        <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="body2" color="text.secondary">
                                Status:
                            </Typography>

                            <Chip
                                size="small"
                                color={Present ? "success" : "error"}
                                label={Present ? "Present" : "Absent"}
                                sx={{ fontWeight: 600 }}
                            />
                        </Stack>
                    </Stack>

                    <Divider />

                    {/* Note */}
                    <TextField
                        label="Note"
                        multiline
                        rows={3}
                        value={formData.note}
                        onChange={handleChangeNote}
                        fullWidth
                        placeholder="Write a note about this student..."
                    />

                    {/* Attendance Action */}
                    <Stack
                        direction="row"
                        spacing={1.5}
                        alignItems="center"
                        flexWrap="wrap"
                    >
                        <Button
                            variant={confirmToggle ? "contained" : "outlined"}
                            color={
                                confirmToggle
                                    ? "warning"
                                    : Present
                                        ? "error"
                                        : "success"
                            }
                            disabled={confirmToggle}
                            onClick={handleToggleAttendance}
                            sx={{
                                textTransform: "none",
                                fontWeight: 600,
                                transition: "all .2s ease",
                                animation: confirmToggle ? `${pulse} 1.4s infinite` : "none",
                            }}
                        >
                            {confirmToggle
                                ? "Change Pending ⏳"
                                : Present
                                    ? "Mark Absent ❌"
                                    : "Mark Present ✅"}
                        </Button>
                        {confirmToggle && (
                            <Tooltip title="  Change will be applied" arrow>
                                <IconButton
                                    size="small"
                                    color="warning"
                                    onClick={handleRetreatToggle}
                                    sx={{
                                        border: "1px dashed",
                                        borderColor: "warning.main",
                                        animation: confirmToggle ? "shake 0.6s ease-in-out" : "none",
                                        "@keyframes shake": {
                                            "0%, 100%": { transform: "translateX(0)" },
                                            "25%": { transform: "translateX(-2px)" },
                                            "75%": { transform: "translateX(2px)" },
                                        },
                                    }}
                                >
                                    <KeyboardReturnIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                    </Stack>

                </DialogContent>

                {/* ===== Actions ===== */}
                <DialogActions
                    sx={{
                        px: 3,
                        py: 2,
                        borderTop: "1px solid",
                        borderColor: "divider",
                        bgcolor: (theme) =>
                            theme.palette.mode === "dark"
                                ? theme.palette.grey[900]
                                : theme.palette.grey[50],
                    }}
                >
                    <Button
                        onClick={handleClosedailog}
                        color="inherit"
                        sx={{
                            textTransform: "none",
                            fontWeight: 500,
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        disabled={loadingToggleStudentAttendanceSession}
                        variant="contained"
                        onClick={handleSave}
                        startIcon={<SaveIcon />}
                        sx={{
                            minWidth: 120,
                            textTransform: "none",
                            fontWeight: 600,
                            boxShadow: "none",
                            "&:hover": {
                                boxShadow: 3,
                            },
                        }}
                    >
                        {loadingToggleStudentAttendanceSession ? "Saving..." : "Save Changes"}


                    </Button>
                </DialogActions>

            </Dialog>

        </>
    );
}
