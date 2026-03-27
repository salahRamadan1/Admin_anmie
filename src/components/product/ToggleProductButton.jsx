// src/components/buttons/ToggleProductButton.jsx
import { CircularProgress, Switch, Tooltip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { toggleProductStatus } from "../../features/product/productAction";

const ToggleProductButton = ({ id, isActive }) => {
  const dispatch = useDispatch();
  const loading = useSelector((s) => s.product.toggleLoadingIds[id]);

  return (
    <Tooltip title={isActive ? "Deactivate" : "Activate"}>
      <span style={{ display: "inline-flex", alignItems: "center" }}>
        {loading ? (
          <CircularProgress size={18} />
        ) : (
          <Switch checked={!!isActive} onChange={() => dispatch(toggleProductStatus(id))} />
        )}
      </span>
    </Tooltip>
  );
};

export default ToggleProductButton;
