const getPlannedDays = (year, month) => {

  return new Date(year, month, 0).getDate();

};



const calculateSalary = (data) => {

  const {
    year,
    month,

    basic,
    hra,
    da,
    ca,
    oa,

    pf,
    insurance,

    paid_leave,
    non_paid_leave,
    deduction,

    salary_rate,
  } = data;




  // PLANNED DAYS

  const planned_days = getPlannedDays(year, month);




  // ACTUAL DAYS

  const actual_days =
    planned_days - Number(non_paid_leave);




  // RATE PER DAY

  const rate_per_day =
    Number(salary_rate) / planned_days;




  // GROSS SALARY

  const gross_salary_per_month =
    Number(basic) +
    Number(hra) +
    Number(da) +
    Number(ca) +
    Number(oa) +
    Number(pf) +
    Number(insurance);




  // NET SALARY

  const net_salary_per_month =
    gross_salary_per_month -
    Number(pf) -
    Number(insurance) -
    Number(deduction);




  // GROSS ANNUAL CTC

  const gross_annual_ctc =
    gross_salary_per_month * 12;




  return {

    planned_days,

    actual_days,

    rate_per_day:
      Number(rate_per_day.toFixed(2)),

    gross_salary_per_month:
      Number(gross_salary_per_month.toFixed(2)),

    net_salary_per_month:
      Number(net_salary_per_month.toFixed(2)),

    gross_annual_ctc:
      Number(gross_annual_ctc.toFixed(2)),
  };
};



module.exports = calculateSalary;