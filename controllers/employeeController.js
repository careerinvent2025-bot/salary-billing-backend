const pool = require("../config/db");




// GET EMPLOYEES

const getEmployees = async (req, res) => {

  try {

    const result = await pool.query(
  `
  SELECT
    e.*,
    c.client_name,
    c.tds_enabled

  FROM employees e

  LEFT JOIN clients c
    ON e.client_id = c.id

  ORDER BY e.id DESC
  `
);

    res.status(200).json(result.rows);

  } catch (error) {

    console.log("Employee Fetch Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};




// ADD EMPLOYEE

const addEmployee = async (req, res) => {

  try {

    const {

  employee_name,

  date_of_joining,

  designation,

  salary_rate,

  client_id,

  deployment,

  basic,

  hra,

  da,

  ca,

  oa,

  employer_pf,

  employee_pf,

  insurance,

} = req.body;




    const result = await pool.query(
      `
      INSERT INTO employees
      (
        employee_name,

        date_of_joining,

        designation,

        salary_rate,

        client_id,

        deployment,

        basic,

        hra,

        da,

        ca,

        oa,

        employer_pf,

        employee_pf,

        insurance
      )

      VALUES
  (
$1,$2,$3,$4,$5,
$6,$7,$8,$9,$10,
$11,$12,$13,$14
)

      RETURNING *
      `,
      [

       employee_name,

date_of_joining,

designation,

salary_rate,

client_id,

deployment,

basic,

hra,

da,

ca,

oa,

employer_pf,

employee_pf,

insurance,
      ]
    );




    res.status(201).json({

      message:
        "Employee Added Successfully",

      employee:
        result.rows[0],
    });

  } catch (error) {

    console.log(
      "Add Employee Error:",
      error
    );

    res.status(500).json({
      message: "Server Error",
    });
  }
};


const updateEmployee = async (req, res) => {
  try {

    const { id } = req.params;

    const {
      employee_name,
      date_of_joining,
      designation,
      salary_rate,
      client_id,
      deployment,
      basic,
      hra,
      da,
      ca,
      oa,
      employer_pf,
      employee_pf,
      insurance,
    } = req.body;

    const result = await pool.query(
      `
      UPDATE employees
      SET
        employee_name = $1,
        date_of_joining = $2,
        designation = $3,
        salary_rate = $4,
        client_id = $5,
        deployment = $6,
        basic = $7,
        hra = $8,
        da = $9,
        ca = $10,
        oa = $11,
        employer_pf = $12,
        employee_pf = $13,
        insurance = $14
      WHERE id = $15
      RETURNING *
      `,
      [
        employee_name,
        date_of_joining,
        designation,
        salary_rate,
        client_id,
        deployment,
        basic,
        hra,
        da,
        ca,
        oa,
        employer_pf,
        employee_pf,
        insurance,
        id,
      ]
    );

    res.json({
      message: "Employee Updated Successfully",
      employee: result.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// DELETE EMPLOYEE

const deleteEmployee = async (req, res) => {

  try {

    const { id } = req.params;




    await pool.query(
      `
      DELETE FROM employees
      WHERE id = $1
      `,
      [id]
    );




    res.status(200).json({

      message:
        "Employee Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Server Error",
    });
  }
};




module.exports = {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
};