import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  TextField,
  Switch,
  FormControlLabel,
  Button,
  Box,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";

export default function CategoryFormDialog({
  open,
  onClose,
  editing,
  form,
  setForm,
  loadingSubmit,
  onSubmit,
  onUploadImage,
  onRemoveImage,
}) {
  const [file, setFile] = useState(null);

  const previewUrl = useMemo(() => {
    if (file) return URL.createObjectURL(file);
    return editing?.image?.url || "";
  }, [file, editing]);

  useEffect(() => {
    return () => {
      // تنظيف url لو كان معمول من createObjectURL
      if (file && previewUrl?.startsWith("blob:")) URL.revokeObjectURL(previewUrl);
    };
  }, [file, previewUrl]);

  const canEditImage = !!editing?._id;

  const handlePickFile = (e) => {
    const f = e.target.files?.[0];
    if (f) setFile(f);
  };

  const handleUpload = async () => {
    if (!file || !canEditImage) return;
    const res = await onUploadImage?.(file);
    if (res?.type?.endsWith("/fulfilled")) setFile(null);
  };

  const handleRemove = async () => {
    if (!canEditImage) return;
    const res = await onRemoveImage?.();
    if (res?.type?.endsWith("/fulfilled")) setFile(null);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{editing ? "Edit Category" : "Add Category"}</DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            fullWidth
          />

          <TextField
            label="Order"
            type="number"
            value={form.order}
            onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))}
            fullWidth
          />

          <FormControlLabel
            control={
              <Switch
                checked={form.isActive}
                onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
              />
            }
            label="Active"
          />

          {/* Image block */}
          <Box sx={{ p: 2, borderRadius: 2, border: "1px solid", borderColor: "divider" }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Category Image
            </Typography>

            {!canEditImage && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Save category first, then upload image.
              </Typography>
            )}

            {previewUrl ? (
              <Box
                component="img"
                src={previewUrl}
                alt="preview"
                sx={{
                  width: "100%",
                  height: 180,
                  objectFit: "cover",
                  borderRadius: 2,
                  mb: 1,
                }}
              />
            ) : (
              <Box
                sx={{
                  width: "100%",
                  height: 180,
                  borderRadius: 2,
                  mb: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "action.hover",
                  color: "text.secondary",
                }}
              >
                No image
              </Box>
            )}

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
              <Button variant="outlined" component="label" disabled={!canEditImage || loadingSubmit}>
                Choose Image
                <input hidden type="file" accept="image/*" onChange={handlePickFile} />
              </Button>

              <Button
                variant="contained"
                onClick={handleUpload}
                disabled={!canEditImage || !file || loadingSubmit}
              >
                {editing?.image?.url ? "Replace" : "Upload"}
              </Button>

              <Button
                color="error"
                variant="outlined"
                onClick={handleRemove}
                disabled={!canEditImage || (!editing?.image?.url && !file) || loadingSubmit}
              >
                Remove
              </Button>
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} disabled={loadingSubmit}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={onSubmit}
          disabled={loadingSubmit || !form.name.trim()}
        >
          {loadingSubmit ? "Saving..." : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
