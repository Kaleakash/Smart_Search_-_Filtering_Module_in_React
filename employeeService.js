import employees from "../mock/employees";

export async function getEmployees() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(employees);
    }, 1000);
  });
}
