import { useEffect, useMemo, useState } from "react";
import { getEmployees } from "../services/employeeService";
import useDebounce from "./useDebounce";
function useEmployeeSearch() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const debouncedSearch = useDebounce(search, 500);
  useEffect(() => {
    async function loadEmployees() {
      const data = await getEmployees();
      setEmployees(data);
    }
    loadEmployees();
  }, []);
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch = employee.name
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());
      const matchesDepartment =
        department === "All" || employee.department === department;
      const matchesStatus = status === "All" || employee.status === status;
      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [employees, debouncedSearch, department, status]);
  return {
    filteredEmployees,
    search,
    department,
    status,
    setSearch,
    setDepartment,
    setStatus,
  };
}
export default useEmployeeSearch;
