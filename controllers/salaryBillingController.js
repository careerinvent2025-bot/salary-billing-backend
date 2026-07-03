const pool = require("../config/db");


// GET ALL SALARY BILLINGS
const getSalaryBillings = async (req, res) => {

  try {

    const result = await pool.query(
      `
      SELECT
        sb.*,
        e.employee_name,
        c.client_name,
        c.tds_enabled
      FROM salary_billings sb

      JOIN employees e
        ON sb.employee_id = e.id

      LEFT JOIN clients c
        ON e.client_id = c.id

      ORDER BY sb.id DESC
      `
    );

    res.status(200).json(result.rows);

  } catch (error) {

    console.log(
      "Get Salary Billings Error:",
      error
    );

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ADD SALARY BILLING
const addSalaryBilling = async (req, res) => {

  try {

    const {

      employee_id,

      year,

      month,

      paid_leave,

      non_paid_leave,


    } = req.body;


    // GET EMPLOYEE + CLIENT DETAILS
    const employeeResult =
      await pool.query(
        `
        SELECT
          e.*,
          c.client_name,
          c.tds_enabled
        FROM employees e

        LEFT JOIN clients c
          ON e.client_id = c.id

        WHERE e.id = $1
        `,
        [employee_id]
      );


    if (
      employeeResult.rows.length === 0
    ) {

      return res.status(404).json({
        message: "Employee not found",
      });
    }


    const employee =
      employeeResult.rows[0];


    // MONTH MAP
    const monthMap = {

      January: 1,
      February: 2,
      March: 3,
      April: 4,
      May: 5,
      June: 6,
      July: 7,
      August: 8,
      September: 9,
      October: 10,
      November: 11,
      December: 12,
    };


    const monthNumber =
      monthMap[month];


    // PLANNED DAYS
    const planned_days =
      new Date(
        year,
        monthNumber,
        0
      ).getDate();


    // // ACTUAL DAYS
    // const actual_days =
    //   planned_days -
    //   Number(non_paid_leave || 0);

    const actual_days = Math.max(
  0,
  planned_days -
    Number(non_paid_leave || 0)
);

    // RATE PER DAY
    const rate_per_day =

      Number(employee.salary_rate || 0) /
      planned_days;


    // GROSS SALARY
    const gross_salary_per_month =

      Number(employee.basic || 0) +

      Number(employee.hra || 0) +

      Number(employee.da || 0) +

      Number(employee.ca || 0) +

      Number(employee.oa || 0) +

      Number(employee.employer_pf || 0) +

      Number(employee.insurance || 0);


    // NET SALARY BEFORE TDS
    const net_salary_per_month =

      gross_salary_per_month -

      Number(employee.employee_pf || 0) -

      Number(employee.insurance || 0);

     // ✅ ACTUAL AMOUNT
const actual_amount =
  actual_days * rate_per_day;


// ✅ Outsource employees are eligible for TDS
const isOutsource =
  employee.deployment === "Outsource";


// ✅ TDS CALCULATION
const tds_amount =
  isOutsource &&
  employee.tds_enabled
    ? actual_amount * 0.10
    : 0;


// ✅ FINAL NET RECEIVABLE
const net_salary_receivable =
  actual_amount - tds_amount;



    // ANNUAL CTC
    const gross_annual_ctc =
      gross_salary_per_month * 12;


    // INSERT INTO DATABASE
    const result = await pool.query(
      `
      INSERT INTO salary_billings
      (
        employee_id,

        year,

        month,

        paid_leave,

        non_paid_leave,

        planned_days,

        actual_days,

        rate_per_day,

        gross_salary_per_month,

        net_salary_per_month,

        gross_annual_ctc,

        tds_amount,

        net_salary_receivable
      )

      VALUES
      (
        $1, $2, $3,
        $4, $5, $6,
        $7, $8, $9,
        $10, $11, $12,
        $13
      )

      RETURNING *
      `,
      [
        employee_id,

        year,

        month,

        paid_leave,

        non_paid_leave,

        planned_days,

        actual_days,

        rate_per_day,

        gross_salary_per_month,

        net_salary_per_month,

        gross_annual_ctc,

        tds_amount,

        net_salary_receivable,
      ]
    );


    res.status(201).json({

      message:
        "Salary Billing Created Successfully",

      salary_billing:
        result.rows[0],
    });

  } catch (error) {

    console.log(
      "Add Salary Billing Error:",
      error
    );

    res.status(500).json({
      message: "Server Error",
    });
  }
};


module.exports = {

  getSalaryBillings,

  addSalaryBilling,
};