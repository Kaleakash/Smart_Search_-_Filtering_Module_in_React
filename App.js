import SearchBar from "./components/ SearchBar";
import DepartmentFilter from "./components/ DepartmentFilter";
import StatusFilter from "./components/StatusFilter";
import EmployeeTable from "./components/EmployeeTable";
import useEmployeeSearch from "./hooks/useEmployeeSearch";
import "./styles/app.css";
function App() {
  const {
    filteredEmployees,
    search,
    department,
    status,
    setSearch,
    setDepartment,

    setStatus,
  } = useEmployeeSearch();
  return (
    <div className="container">
      <h1>Employee Management Dashboard</h1>
      <div className="filters">
        <SearchBar searchTerm={search} onSearch={setSearch} />
        <DepartmentFilter
          department={department}
          onDepartmentChange={setDepartment}
        />
        <StatusFilter status={status} onStatusChange={setStatus} />
      </div>
      <EmployeeTable employees={filteredEmployees} />
    </div>
  );
}

export default App;
