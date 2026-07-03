const express = require("express");

const router = express.Router();

const {
  getSalaryBillings,
  addSalaryBilling,
} = require("../controllers/salaryBillingController");




// GET ALL SALARY BILLINGS

router.get(
  "/",
  getSalaryBillings
);




// ADD SALARY BILLING

router.post(
  "/",
  addSalaryBilling
);




module.exports = router;