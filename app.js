// app.js
import express from "express";
const app = express();

import employees from "./db/employees.js";

// GET /
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

// GET /employees
app.get("/employees", (req, res) => {
  res.json(employees);
});

// GET /employees/random
app.get("/employees/random", (req, res) => {
  const randomEmployee =
    employees[Math.floor(Math.random() * employees.length)];
  res.json(randomEmployee);
});

app.get("/employees/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  res.json(employee);
});

export default app;
