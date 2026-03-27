import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  IconButton,
  Chip,
  CircularProgress,
  Box,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CategoriesTable({
  items,
  loading,
  loadingSubmit,
  onEdit,
  onDelete,
}) {
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>Image</b></TableCell>
            <TableCell><b>Name</b></TableCell>
            <TableCell><b>Order</b></TableCell>
            <TableCell><b>Status</b></TableCell>
            <TableCell align="right"><b>Actions</b></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                <CircularProgress />
              </TableCell>
            </TableRow>
          ) : items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                No categories found
              </TableCell>
            </TableRow>
          ) : (
            items.map((cat) => (
              <TableRow key={cat._id} hover>
                <TableCell>
                  {cat?.image?.url ? (
                    <Box
                      component="img"
                      src={cat.image.url}
                      alt={cat.name}
                      sx={{
                        width: 44,
                        height: 44,
                        objectFit: "cover",
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "divider",
                      }}
                    />
                  ) : (
                    "-"
                  )}
                </TableCell>

                <TableCell>{cat.name}</TableCell>

                <TableCell>{cat.order ?? 0}</TableCell>

                <TableCell>
                  {cat.isActive ? (
                    <Chip label="Active" color="success" size="small" />
                  ) : (
                    <Chip label="Hidden" size="small" />
                  )}
                </TableCell>

                <TableCell align="right">
                  <IconButton onClick={() => onEdit(cat)} disabled={loadingSubmit}>
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => onDelete(cat)} disabled={loadingSubmit}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
