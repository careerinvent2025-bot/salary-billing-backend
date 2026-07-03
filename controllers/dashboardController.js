const pool = require("../config/db");




// DASHBOARD STATS

const getDashboardStats = async (
  req,
  res
) => {

  try {

    // TOTAL EMPLOYEES

    const employeeResult =
      await pool.query(
        `
        SELECT COUNT(*) AS total_employees
        FROM employees
        `
      );




    // TOTAL CLIENTS

    const clientResult =
      await pool.query(
        `
        SELECT COUNT(*) AS total_clients
        FROM clients
        `
      );




    // TOTAL MONTHLY SALARY

    const salaryResult =
      await pool.query(
        `
        SELECT
          COALESCE(
            SUM(net_salary_per_month),
            0
          ) AS total_salary
        FROM salary_billings
        `
      );




    // TOTAL ANNUAL CTC

    const ctcResult =
      await pool.query(
        `
        SELECT
          COALESCE(
            SUM(gross_annual_ctc),
            0
          ) AS total_ctc
        FROM salary_billings
        `
      );




    res.status(200).json({

      total_employees:
        employeeResult.rows[0]
          .total_employees,

      total_clients:
        clientResult.rows[0]
          .total_clients,

      total_salary:
        salaryResult.rows[0]
          .total_salary,

      total_ctc:
        ctcResult.rows[0]
          .total_ctc,
    });

  } catch (error) {

    console.log(
      "Dashboard Stats Error:",
      error
    );

    res.status(500).json({
      message: "Server Error",
    });
  }
};




module.exports = {
  getDashboardStats,
};