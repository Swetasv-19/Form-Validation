const express = require("express");

const { register } = require("../controllers/registerController");
const { login } = require("../controllers/loginController");

const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} = require("../controllers/userController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/users", getAllUsers);         
router.get("/users/:id", getUserById);      
router.put("/users/:id", updateUser);       
router.delete("/users/:id", deleteUser);   

module.exports=router
