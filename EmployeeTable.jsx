import EmployeeCard from "./EmployeeCard";
import EmptyState from "./EmptyState";
function EmployeeTable({ employees }) {
  if (employees.length === 0) {
    return <EmptyState />;
  }
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Department</th>
          <th>Designation</th>
          <th>Experience</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((employee) => (
          <EmployeeCard key={employee.id} employee={employee} />
        ))}
      </tbody>
    </table>
  );
}
export default EmployeeTable;
