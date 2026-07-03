const express = require("express");

const router = express.Router();

const {
  getClients,
  addClient,
  deleteClient,
} = require("../controllers/clientController");



// GET CLIENTS
router.get("/", getClients);



// ADD CLIENT
router.post("/", addClient);



// DELETE CLIENT
router.delete("/:id", deleteClient);



module.exports = router;