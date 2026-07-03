const express = require("express");
const cors = require("cors");

require("dotenv").config();

const employeeRoutes = require("./routes/employeeRoutes");

const clientRoutes = require("./routes/clientRoutes");

const salaryBillingRoutes = require("./routes/salaryBillingRoutes");

const dashboardRoutes =
  require("./routes/dashboardRoutes");

const app = express();

app.use(cors());

app.use(express.json());




// ROUTES

app.use(
  "/api/employees",
  employeeRoutes
);

app.use(
  "/api/clients",
  clientRoutes
);

app.use(
  "/api/salary-billings",
  salaryBillingRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);


// TEST ROUTE

app.get("/", (req, res) => {

  res.send(
    "Salary Billing Backend Running"
  );

});




const PORT =
  process.env.PORT || 5001;




app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});