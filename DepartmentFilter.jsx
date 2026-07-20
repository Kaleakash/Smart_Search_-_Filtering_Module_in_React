function DepartmentFilter({ department, onDepartmentChange }) {
  return (
    <select
      value={department}
      onChange={(e) => onDepartmentChange(e.target.value)}
    >
      <option>All</option>
      <option>IT</option>
      <option>HR</option>
      <option>Finance</option>
      <option>Sales</option>
      <option>Marketing</option>
    </select>
  );
}
export default DepartmentFilter;
