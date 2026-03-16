import React from "react";
import TableComponent from "../components/TableComponent";

function StudentsPage() {

  const students = [
    { id: 1, name: "Rahul", role: "Student" },
    { id: 2, name: "Anita", role: "Student" },
    { id: 3, name: "Kiran", role: "Student" }
  ];

  return (
    <div>
      <TableComponent title="Students List" data={students} />
    </div>
  );
}

export default StudentsPage;