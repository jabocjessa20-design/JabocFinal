const express = require('express');
const router = express.Router();

const { User } = require('../models');

// Create new user
router.post("/new", async (req, res) => {
  try {
    const user = req.body;
    console.log(user);
    await User.create(user);
    res.status(200).send({
      message: "Successfully created user",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occurred during adding new user",
      error,
    });
  }
});

// Get all users
router.get("/", async (req, res) => {
  try {
    const listOfUsers = await User.findAll();
    res.status(200).json(listOfUsers);
  } catch (error) {
    res.status(500).send({
      message: "An error occurred while retrieving user data",
      error,
    });
  }
});

// Update user by id
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { start_time, end_time, status } = req.body;

    const updateUser = await User.update(
      { start_time, end_time, status },
      { where: { id } }
    );

    res.status(200).send({
      message: "Successfully updated user",
      data: updateUser,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occurred when updating record",
      error,
    });
  }
});

module.exports = router;
