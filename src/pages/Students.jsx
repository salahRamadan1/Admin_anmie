import {
  Box,
  Container,
  Typography,
  Alert,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getStudents } from "../features/students/studentAction";
 import { useSearchParams } from "react-router-dom";
import PeopleIcon from "@mui/icons-material/People";
import SearchStudents from "../components/students/Btnstudents/SearchStudents.jsx";
import SortStudents from "../components/students/Btnstudents/SortStudents.jsx";
import GradeFilter from "../components/students/Btnstudents/GradeFilter.jsx";
import ResetButton from "../components/students/Btnstudents/ResetButton.jsx";
import PaginationStudents from "../components/students/Btnstudents/PaginationStudents.jsx";
import ButttonAddStudents from "../components/students/Btnstudents/ButttonAddStudents.jsx"
import StudentsTable from "../components/students/HomeStudents/StudentsTable.jsx.jsx";
import { buildStudentsUrl } from "../utils/studentsUrl/buildUrl.js";


export default function Students() {
  // 🔎 Read query parameters from the URL (search, page, filters, etc.)
  const [searchParams] = useSearchParams();

  // 🧠 Redux dispatch function
  const dispatch = useDispatch();

  // 📦 Select student-related state from Redux store
  const {
    loadingGetStudent,          // Loading state while fetching students
    errorGetStudent,            // Backend/server error
    errorGetStudentNetWork,     // Network error (internet/server issues)
    totalPages,                 // Total number of pages for pagination
    students,                   // Students list
    totalStudents               // Total number of students count
  } = useSelector((state) => state.student);

  // 🎨 Access theme for dark/light mode styling
  const theme = useTheme();

  // 🚀 Fetch students whenever URL search parameters change
  useEffect(() => {
    // Build API URL based on current query parameters
    const url = buildStudentsUrl(searchParams);

    // Dispatch Redux action to fetch students
    dispatch(getStudents(url));

  }, [dispatch, searchParams]);


  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* ============================= */}
      {/* Error Alerts */}
      {/* Show backend & network errors using Material-UI Alert */}
      {/* ============================= */}
      {errorGetStudent && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
            borderRadius: 2,
            fontWeight: 600,
            animation: 'slideInDown 0.3s ease',
          }}
        >
          ❌ {errorGetStudent}
        </Alert>
      )}

      {errorGetStudentNetWork && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
            borderRadius: 2,
            fontWeight: 600,
            animation: 'slideInDown 0.3s ease',
          }}
        >
          🌐 Network Error: {errorGetStudentNetWork}
        </Alert>
      )}

      {/* ============================= */}
      {/* Main Content */}
      {/* Only show if there are no errors */}
      {/* ============================= */}
      {!errorGetStudent && !errorGetStudentNetWork && (
        <>
          {/* ============================= */}
          {/* Header */}
          {/* Page title and subtitle */}
          {/* ============================= */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: theme.palette.text.primary,
                mb: 1,
              }}
            >
              Student Management
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Add, Edit, and Delete student data
            </Typography>
          </Box>

          {/* ============================= */}
          {/* Top Actions */}
          {/* Search, Sort, Filter, Reset, Add Student Button */}
          {/* Responsive layout for mobile & desktop */}
          {/* ============================= */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              mb: 3,
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
            }}
          >
            <SearchStudents />
            <SortStudents disabled={loadingGetStudent} />
            <GradeFilter disabled={loadingGetStudent} />
            <ResetButton disabled={loadingGetStudent} />
          </Box>

          {/* Add Student Button centered */}
          <Box sx={{ display: "flex", justifyContent: "center", my: 2 }}>
            <ButttonAddStudents disabled={loadingGetStudent} />
          </Box>

          {/* ============================= */}
          {/* Students Table */}
          {/* Table showing students fetched from API */}
          {/* ============================= */}
          <StudentsTable />

          {/* ============================= */}
          {/* Pagination */}
          {/* Only show if there are students */}
          {/* ============================= */}
          {students.length > 0 && (
            <PaginationStudents disabled={loadingGetStudent} totalPages={totalPages} />
          )}

          {/* ============================= */}
          {/* Total Students Stats Card */}
          {/* Dashboard-style card showing total students */}
          {/* ============================= */}
          <Box
            sx={{
              mt: 4,
              p: 3,
              borderRadius: 3,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
              color: "#fff",
              boxShadow: `0 12px 30px ${theme.palette.primary.main}40`,
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: `0 18px 40px ${theme.palette.primary.main}60`,
              },
            }}
          >
            {/* Background icon for visual style */}
            <PeopleIcon
              sx={{
                position: "absolute",
                top: -10,
                right: -10,
                fontSize: 120,
                opacity: 0.15,
              }}
            />

            {/* Card subtitle */}
            <Typography
              variant="body2"
              sx={{
                opacity: 0.9,
                fontWeight: 600,
                letterSpacing: 0.5,
                mb: 1,
              }}
            >
              Total Students Enrolled
            </Typography>

            {/* Card main number */}
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2.4rem", sm: "3rem" },
              }}
            >
              {loadingGetStudent ? "—" : totalStudents ?? students.length}
            </Typography>
          </Box>
        </>
      )}
    </Container>

  );
}
