function EmployeeCard({ employee }) {
  return (
    <tr>
      <td>{employee.id}</td>
      <td>{employee.name}</td>
      <td>{employee.department}</td>
      <td>{employee.designation}</td>
      <td>{employee.experience} Years</td>
      <td>{employee.status}</td>
    </tr>
  );
}
export default EmployeeCard;
