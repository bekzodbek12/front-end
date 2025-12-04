const { User } = require("../model/usersSchema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
// Posting the user
const postRegister = async (req, res) => {
  try {
    const {
      username,
      password,
      firstname,
      lastname,
      birthday,
      jinsi,
      address,
      phone,
    } = req.body;
    /*
    Request is when frontend does the changes or wants to save the data and wants to  inform the backend
      we do req. body because frontend sends
      fetch("http://localhost:3000/register", {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify({ username: "Samir", password: "1234" })
     });
     and there is o property body, that sends the info 
      */
    const existingUser = await User.findOne({ username });
    //findone
    /*
    findOne came from the library mongoose, the reason why we didnt import mongoose in this file is that when we were creating userSchema we have already imported it and mongoose has already provided the methods like:
    findOne()
    find()
    findById()
    create()
    save()
    deleteOne().
    The method findone returns a found object if it found the user(by username in our example), and returns null if it doesn`t.
    IT DIRECTLY REFERS TO DATA BASE, SO THAT IS WHY WE ARE USING AWAIT.
    it works like find method in js 
    */
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Ism ishlatilgan",
      });
      //here we use json because the internet can only read strings
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({
        username,
        password: hashedPassword,
        firstname,
        lastname,
        birthday,
        jinsi,
        address,
        phone,
      });
      //we do new User instead of a simple object because,we have created the schema and now we are just filling the schema with keys and values
      await newUser.save();
      //save(), saves the information on the data base
      //save
      return res.status(201).json({
        success: true,
        message: "Togri",
        innerData: newUser,
      });
    }
  } catch (error) {
    console.log("Xato:", error);
    return res.status(500).json({
      success: false,
      message: "Server hatosi",
    });
  }
};

// Getting the user
const getUsers = async (req, res) => {
  try {
    const users = await User.find({});
    //Find is a method from mongoose which takes object as an argument, here as the object is empty it finds all the elements and it lways returns an array
    res.json({
      success: true,
      message: "Successfull",
      innerData: users,
    });
  } catch (error) {
    console.error("Error fetching", error);
    res.status(500).json({
      success: false,
      message: "Server hatosi",
    });
  }
};

//getUserById
const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res.json({ message: "User found", user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Updating the user
const updateUser = async (req, res) => {
  /*
  req is a big object where a lot of keys are located:
  req.body – data sent from the frontend (POST, PUT).
  req.params – URL params like /users/:id.
  req.query – query params like /users?id=10.
  req.headers – request headers.
  req.method – request method (GET, POST, etc.).
  req.url – the request URL.
  req.cookies – if cookie parser is used.
  req.ip – user’s IP.
  Internal Node.js properties like streams, sockets, etc.
  */

  /*
  res is also a big object however the properties are different:
  res.send()=>it sends the response to the frontend, it can be everything object, text,html
  res.json()=>the same with send however it is guaranteed that it will be in json format 
  res.status()=>sets the http code of status, it doesnt send anything
  res.redirect()=>redirects to the other page, res.redirect("/login");
  res.end()=>just says to the server that we have finished res.status(200).end();
  res.set()=>sets the http-header 
  */
  try {
    const { id } = req.params;
    const { username, lastname, phone, address } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { username, lastname, phone, address },
      { new: true }
    );
    if (!updatedUser) {
      return res.status(404).json({
        succes: false,
        message: "User is not found",
      });
    } else {
      return res.status(200).json({
        succes: true,
        message: "User is updated successfully",
        user: updateUser,
      });
    }
  } catch (error) {
    res.status(500).json({
      succes: false,
      message: "Internal server error",
      error: error.message,
      /* In try catch, the error in catch has its built-in methods:
  error.message-the description of the error
  error.name-the type of an error
  error.stack-the place where the error was
  */
    });
  }
};

// Deleting the user
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({
        succes: false,
        message: "User is not found",
      });
    } else {
      return res.status(200).json({
        succes: true,
        message: "User is deleted successfully",
        user: deletedUser,
      });
    }
  } catch (error) {
    res.status(500).json({
      succes: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

//Login
const postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Username is invalid",
      });
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password",
      });
    }
    const token = jwt.sign({ username: user.username }, "secret"); //we can also set a date by doing ,expiresIn:"1h", Note:it has tobe expiresIn and 1h or 30d and so on,
    //secret means that
    return res.json({
      message: "Token",
      token: token,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      succes: false,
      message: "Server error during logging",
    });
  }
};

module.exports = {
  postRegister,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  postLogin,
};
