import React, { useState, useEffect } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  TextField,
  Button,
  useTheme,
  Box,
  Stack,
  Paper,
  Divider,
  Chip,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import CancelIcon from "@mui/icons-material/Cancel";
import BlockIcon from "@mui/icons-material/Block";
import { getExamBySession } from "../../features/exam/examAction";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";

const FetchMarksStudents = ({ exam }) => {
  const theme = useTheme();
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [tempMark, setTempMark] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    if (exam?.students) {
      const formatted = exam.students
        .map((s) => ({
          id: s.studentId._id,
          name: s.studentId.name,
          mark: s.mark,
          status: s.status,
        }))
        // ترتيب تلقائي من الأعلى إلى الأقل
        .sort((a, b) => b.mark - a.mark);

      setStudents(formatted);
    }
    dispatch(getExamBySession(id));
  }, [exam]);

  const handleEdit = (student) => {
    setEditingId(student.id);
    setTempMark(student.mark);
  };

  const handleSave = (id) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, mark: tempMark } : s))
    );
    setEditingId(null);
    // هنا ممكن تعمل call للـ backend لتحديث الدرجة
  };

  // حساب اللون والايقونة حسب totalMark
  const getMarkColorAndIcon = (mark, status) => {
    if (status === "absent") return { color: "default", icon: <BlockIcon fontSize="small" /> };

    const percentage = (mark / exam.totalMark) * 100;

    if (percentage >= 85) return { color: "success", icon: <CheckCircleIcon fontSize="small" /> };
    if (percentage >= 50) return { color: "warning", icon: <WarningIcon fontSize="small" /> };
    return { color: "error", icon: <CancelIcon fontSize="small" /> };
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ boxShadow: 5, mb: 2 }}>
      {exam && (
        <Accordion
          defaultExpanded
          sx={{
            bgcolor: theme.palette.mode === "dark" ? theme.palette.grey[900] : theme.palette.grey[100],
            borderRadius: 2,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {exam?.title} (Total Mark: {exam?.totalMark})
            </Typography>
          </AccordionSummary>

          <AccordionDetails>
            {/* Search bar فقط */}
            <Box sx={{ display: "flex", alignItems: "center", mb: 2, gap: 1, flexWrap: "wrap" }}>
              <TextField
                label="Search Student"
                size="small"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Box>

            {/* Header */}
            <Box sx={{ display: "flex", justifyContent: "space-between", px: 1, py: 1, mb: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, minWidth: 140 }}>
                Student Name
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                Exam Mark
              </Typography>
              <Box sx={{ width: 100 }} />
            </Box>
            <Divider sx={{ mb: 1 }} />

            {/* Students List */}
            <Stack spacing={1}>
              {filteredStudents.map((student) => {
                const { color, icon } = getMarkColorAndIcon(student.mark, student.status);

                return (
                  <Paper
                    key={student.id}
                    elevation={2}
                    sx={{
                      p: 1.5,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      borderRadius: 2,
                      bgcolor: theme.palette.mode === "dark" ? theme.palette.grey[800] : theme.palette.grey[50],
                      transition: "0.3s",
                      cursor: "pointer",
                      boxShadow:
                        theme.palette.mode === "dark"
                          ? `0 0 10px rgba(0,255,255,0.3)`
                          : `0 0 10px rgba(0,123,255,0.3)`,
                      "&:hover": {
                        boxShadow:
                          theme.palette.mode === "dark"
                            ? `0 0 20px rgba(0,255,255,0.7)`
                            : `0 0 20px rgba(0,123,255,0.7)`,
                      },
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ minWidth: 140 }}>
                      {student.name}
                    </Typography>

                    {editingId === student.id ? (
                      <TextField
                        type="number"
                        size="small"
                        value={tempMark}
                        onChange={(e) => setTempMark(e.target.value)}
                        sx={{ width: 100, mx: 1 }}
                      />
                    ) : (
                      <Chip label={student.mark} color={color} icon={icon} sx={{ mx: 1 }} />
                    )}

                    {editingId === student.id ? (
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<SaveIcon />}
                        onClick={() => handleSave(student.id)}
                      >
                        Save
                      </Button>
                    ) : (
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<EditIcon />}
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </Button>
                    )}
                  </Paper>
                );
              })}
            </Stack>
          </AccordionDetails>
        </Accordion>
      )}
    </Box>
  );
};

export default FetchMarksStudents;
