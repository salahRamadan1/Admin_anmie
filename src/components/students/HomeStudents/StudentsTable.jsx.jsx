import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Typography,
  Chip,
  CircularProgress,
  Button,
  Grid,
  Card,
  CardContent,
  Stack,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { getStudents } from '../../../features/students/studentAction';
import ButtonDeleteStudent from '../Btnstudents/ButtonDeleteStudent';
import ButtonUpdateStudent from '../Btnstudents/ButtonUpdateStudent';
import SchoolIcon from "@mui/icons-material/School";
import DynamicSnackbar from '../../alerts/DynamicSnackbar';
import StudentsGridSkeleton from './StudentsGridSkeleton';

export default function StudentsTable() {
  // ==============================
  // Local State
  // ==============================
  const [page, setPage] = useState(1);      // Current page for pagination
  const [search, setSearch] = useState(""); // Search keyword
  const [grade, setGrade] = useState("");   // Selected grade filter
  const [sort, setSort] = useState("");     // Selected sort option

  // ==============================
  // Redux
  // ==============================
  const dispatch = useDispatch();           // Dispatch actions
  const {
    loadingGetStudent,
    errorGetStudent,
    errorGetStudentNetWork,
    students
  } = useSelector(state => state.student); // Access students state from Redux

  // ==============================
  // Theme (for UI styling if needed)
  // ==============================
  const theme = useTheme();

  // ==============================
  // Fetch Students Function
  // ==============================
  // Builds API URL with query parameters based on state
  // Then dispatches Redux action to fetch students
  const fetchStudents = () => {
    let url = `/student/getStudents?page=${page}`;
    if (search) url += `&keyword=${search}`;  // Add search filter
    if (grade) url += `&grade=${grade}`;      // Add grade filter
    if (sort) url += `&sort=${sort}`;         // Add sort option

    dispatch(getStudents(url)); // Trigger API request via Redux
  };

  // ==============================
  // Effect: Fetch Students on State Change
  // ==============================
  // Whenever page, search, grade, or sort changes, fetch students again
  useEffect(() => {
    fetchStudents();
  }, [page, search, grade, sort]);

  return (
    <Box>
      {/* ==============================
      Error Handling
      Show error messages using a dynamic snackbar
  ============================== */}
      {errorGetStudent && <DynamicSnackbar type="error" message={errorGetStudent} />}
      {errorGetStudentNetWork && <DynamicSnackbar type="error" message={errorGetStudentNetWork} />}

      {/* ==============================
      Loading State
      Show spinner while students are being fetched
  ============================== */}
      {loadingGetStudent ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "400px",
          }}
        >
          <StudentsGridSkeleton count={6} />
        </Box>
      ) : (
        // ==============================
        // Students Grid
        // ==============================
        <Grid container spacing={3}>
          {students && students.length > 0 ? (
            students.map((student) => (
              <Grid key={student._id} size={{ xs: 12, sm: 6, md: 4 }}>
                {/* ==============================
                Student Card
                Shows student info with hover effect
            ============================== */}
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: theme.shadows[3],
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",   // Lift card on hover
                      boxShadow: theme.shadows[8],     // Stronger shadow on hover
                    },
                  }}
                >
                  <CardContent>
                    {/* ==============================
                    Name and Grade
                ============================== */}
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="h6" fontWeight={700}>
                        {student.name}
                      </Typography>
                      <Chip
                        label={`Grade ${student.grade}`}
                        color="secondary"
                        size="small"
                      />
                    </Stack>

                    {/* ==============================
                    Student Info
                    Phone, Parent, Payment
                ============================== */}
                    <Stack spacing={1} sx={{ mt: 2 }}>
                      <Typography variant="body2">
                        📞 <strong>Phone:</strong> {student.phone}
                      </Typography>

                      <Typography variant="body2">
                        👨‍👩‍👦 <strong>Parent:</strong> {student.parentPhone}
                      </Typography>

                      <Box variant="body2">
                        💰 <strong>Payment:</strong>{" "}
                        <Chip
                          label={student.payment > 0 ? student.payment : "Not Paid || free"}
                          size="small"
                          color={student.payment > 0 ? "success" : "error"}
                        />
                      </Box>
                    </Stack>

                    {/* ==============================
                    Actions
                    View, Update, Delete buttons
                ============================== */}
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mt: 3 }}
                    >
                      <Button size="small" variant="outlined">
                        View
                      </Button>

                      <Stack direction="row" spacing={1}>
                        <ButtonUpdateStudent studentId={student._id} />
                        <ButtonDeleteStudent studentId={student._id} />
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : (
            // ==============================
            // Empty State
            // Shows when there are no students
            // ==============================
            <Grid size={12}>
              <Box
                sx={{
                  textAlign: "center",
                  py: 6,
                  borderRadius: 4,
                  background: `linear-gradient(135deg, 
                ${alpha(theme.palette.primary.main, 0.08)}, 
                ${alpha(theme.palette.secondary.main, 0.08)})`,
                  border: `1px dashed ${theme.palette.divider}`,
                }}
              >
                <SchoolIcon
                  sx={{
                    fontSize: 60,
                    color: theme.palette.primary.main,
                    mb: 2,
                  }}
                />

                <Typography variant="h6" fontWeight={700}>
                  No Students Yet
                </Typography>

                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  Start by adding your first student to the system
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      )}
    </Box>

  )
}
