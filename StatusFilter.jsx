function StatusFilter({ status, onStatusChange }) {
  return (
    <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
      <option>All</option>
      <option>Active</option>
      <option>Inactive</option>
    </select>
  );
}
export default StatusFilter;
