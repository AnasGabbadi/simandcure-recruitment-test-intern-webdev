const database = require('../database');

const getAllUsers = async (req, res) => {
    res.status(200).json(database.users);
};

module.exports = {
  getAllUsers
};