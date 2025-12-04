const { Edu } = require("../model/EduSchema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { deleteUser } = require("./users.controller");

// Post the Edu
const postEdu = async (req, res) => {
  try {
    const { city, street, center_name, branch, rating } = req.body;
    const existingEdu = await Edu.findOne({ center_name });
    if (existingEdu) {
      return res.status(400).json({
        success: false,
        message: "Center name is already taken",
      });
    } else {
      const edu = new Edu({
        city,
        street,
        center_name,
        branch,
        rating,
      });
      await edu.save();
    }
    res.status(201).json({
      success: true,
      message: "The center has been created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "The internal server error",
    });
  }
};

// get the edu
const getEdu = async (req, res) => {
  try {
    const edu = await Edu.find({});
    return res.status(200).json({
      succes: true,
      message: "The centers were gotten successfully",
      centers: edu,
    });
  } catch (error) {
    return res.status(500).json({
      succes: false,
      message: "Internal server error",
    });
  }
};

//  get the edu by id
const getEduById = async (req, res) => {
  try {
    const id = req.params.id;
    const foundEdu = await Edu.findById(id);
    if (foundEdu) {
      return res.status(200).json({
        succes: true,
        message: "User was found successfully",
        center: foundEdu,
      });
    } else {
      return res.status(404).json({
        succes: false,
        message: "User is not found",
      });
    }
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Internal server error",
    });
  }
};
//delete the edu
const deleteEdu = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedEdu = await Edu.findByIdAndDelete(id);
    if (deletedEdu) {
      return res.status(200).json({
        success: true,
        message: "User was deleted successfully",
        center: deletedEdu,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: "User is not found",
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const updateEdu = async (req, res) => {
  try {
    const id = req.params.id;
    const {
      city,
      street,
      center_name,
      branch,
      rating,
    }= req.body
    const unique = await Edu.findOne({ center_name });
    if (unique) {
      return res.status(400).json({
        succes: false,
        message: "Center name is already taken",
      });
    } else {
      const updatedEdu = await Edu.findByIdAndUpdate(
        id,
        {
          city,
          street,
          center_name,
          branch,
          rating,
        },
        {
          new: true,
        }
      );
      if(updatedEdu){
        return res.status(200).json({
          succes:true,
          message:"The edu was updated successfully",
          center:updatedEdu
        })
      }else{
        return res.status(404),json({
          succes:false,
          message:"User is not found"
        })
      }
    }
  } catch (error) {
    return res.status(500).json({
      success:false,
      message:"Internal server error"
    })
  }
};
//Searching the Edu
const searchEdu = async (req, res) => {
    try {
        const { center_name } = req.query; 

        if (!center_name) {
            return res.status(400).json({
                success: false,
                message: "center_name parametri kiritilishi kerak."
            });
        }

        const results = await Edu.find({ center_name }); 

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Hech qanday markaz topilmadi."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Markazlar topildi.",
            innerData: results
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Server xatosi."
        });
    }
};
module.exports = { postEdu, getEdu, deleteEdu, getEduById , updateEdu, searchEdu};
