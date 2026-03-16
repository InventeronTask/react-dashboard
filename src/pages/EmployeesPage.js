import React from "react";
import TableComponent from "../components/TableComponent";

function EmployeesPage() {

  const employees = [
    { id: 1, name: "John", role: "Manager" },
    { id: 2, name: "Sara", role: "Developer" },
    { id: 3, name: "David", role: "Designer" }
  ];

  return (
    <div>
      <TableComponent title="Employees List" data={employees} />
    </div>
  );
}

export default EmployeesPage;