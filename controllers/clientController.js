const pool = require("../config/db");



// GET CLIENTS

const getClients = async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM clients ORDER BY id DESC"
    );

    res.status(200).json(result.rows);

  } catch (error) {

    console.log("Get Clients Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};




// ADD CLIENT

const addClient = async (req, res) => {

  try {

    const {
      client_name,
      gst,
    } = req.body;





    const result = await pool.query(
      `
      INSERT INTO clients
      (
        client_name,
        gst
      )

      VALUES ($1, $2)

      RETURNING *
      `,
      [
        client_name,
        gst,
      ]
    );





    res.status(201).json({

      message:
        "Client Added Successfully",

      client:
        result.rows[0],
    });

  } catch (error) {

    console.log(
      "Add Client Error:",
      error
    );

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// DELETE CLIENT

const deleteClient = async (req, res) => {

  try {

    const { id } = req.params;





    // CHECK EMPLOYEE LINK

    const employeeCheck = await pool.query(

      `
      SELECT *
      FROM employees
      WHERE client_id = $1
      `,
      [id]
    );





    // IF EMPLOYEES EXIST

    if (employeeCheck.rows.length > 0) {

      return res.status(400).json({

        message:
          "This client is assigned to employees and cannot be deleted.",
      });
    }





    // DELETE CLIENT

    const result = await pool.query(

      `
      DELETE FROM clients
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );





    // CLIENT NOT FOUND

    if (result.rows.length === 0) {

      return res.status(404).json({

        message:
          "Client not found.",
      });
    }





    res.status(200).json({

      message:
        "Client Deleted Successfully",
    });

  } catch (error) {

    console.log("DELETE CLIENT ERROR:", error);

    res.status(500).json({

      message:
        "Server Error",
    });
  }
};


module.exports = {

  getClients,

  addClient,

  deleteClient,
};