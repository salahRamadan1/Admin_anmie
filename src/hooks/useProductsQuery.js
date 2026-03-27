import { useEffect, useMemo, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/product/productAction";

function useDebouncedValue(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export const useProductsQuery = () => {
  const dispatch = useDispatch();

  const list = useSelector((s) => s.product.list);
  const { items, loading, error, page, limit, results } = list;

  // state
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 400);

  const [sort, setSort] = useState("-createdAt");
  const [status, setStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  // ✅ refetch trigger
  const [refreshKey, setRefreshKey] = useState(0);
  const refetch = useCallback(() => setRefreshKey((x) => x + 1), []);

  const params = useMemo(() => {
    const p = { page: currentPage, limit: 12, sort };

    // لو اسم السيرش مختلف عدّل هنا
    if (debouncedSearch.trim()) p.keyword = debouncedSearch.trim();

    if (status === "active") p.isActive = true;
    if (status === "hidden") p.isActive = false;

    return p;
  }, [currentPage, sort, status, debouncedSearch]);

  useEffect(() => {
    dispatch(fetchProducts(params));
  }, [dispatch, params, refreshKey]); // ✅ refreshKey هنا

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, sort, status]);

  const totalPages = Math.max(1, Math.ceil((results || 0) / (limit || 12)));

  return {
    items,
    loading,
    error,
    page,
    limit,
    results,
    totalPages,

    search,
    setSearch,
    sort,
    setSort,
    status,
    setStatus,
    currentPage,
    setCurrentPage,

    // ✅ الجديد
    refetch,
  };
};
