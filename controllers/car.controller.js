const { Car } = require("../model/carSchema");

const postCars = async (req, res) => {
  try {
    const {
      title,
      model,
      descreption,
      color,
      horsePower,
      carType,
      charging,
      weight,
      gasoline,
      yearMachine,
      price,
    } = req.body;
    const createdCar = new Car({
      title,
      model,
      descreption,
      color,
      horsePower,
      carType,
      charging,
      weight,
      gasoline,
      yearMachine,
      price,
    });

    await createdCar.save();
    return res.status(200).json({
      succes: true,
      message: "Car was added successfully",
    });
  } catch (error) {
    return res.status(500).json({
      succes: false,
      message: "Internal server error",
    });
  }
};
//gettingCars
const getCars = async (req, res) => {
  try {
    const foundCar = await Car.find({});
    return res.status(200).json({
      succes: true,
      message: "The cars were gotten successfully",
      cars: foundCar,
    });
  } catch (error) {
    return res.status(500).json({
      succes: false,
      message: "Internal server error",
    });
  }
};
// getcarbyid
const getCarById = async (req, res) => {
  try {
    const id = req.params.id;
    const foundCar = await Car.findById(id);
    if (foundCar) {
      return res.status(200).json({
        success: true,
        message: "Car was found successfully",
        car: foundCar,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: "Car is not found",
      });
    }
  } catch (error) {
    return res.status(500).json({
      succes: false,
      message: "Internal server error",
    });
  }
};
//updateCar
const updateCar = async (req, res) => {
  try {
    const id = req.params.id;
    const {
      title,
        model,
        descreption,
        color,
        horsePower,
        carType,
        charging,
        weight,
        gasoline,
        yearMachine,
        price,
    } = req.body
    const foundCar = await Car.findByIdAndUpdate(
      id,
      {
        title,
        model,
        descreption,
        color,
        horsePower,
        carType,
        charging,
        weight,
        gasoline,
        yearMachine,
        price,
      },
      {
        new: true,
      }
    );
    if(foundCar){
      return res.status(200).json({
        succes:true,
        message:"Car was updated sucessfully",
        car:foundCar
      })
    }else{
      return res.status(404).json({
        succes:false,
        message:"Car is not found"
      })
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
//deleteCar
const deleteCar = async(req, res)=>{
  try{
  const {id} = req.params
  const foundCar = await Car.findByIdAndDelete(id)
   if(foundCar){
      return res.status(200).json({
        succes:true,
        message:"Car was deleted sucessfully",
        car:foundCar
      })
    }else{
      return res.status(404).json({
        succes:false,
        message:"Car is not found"
      })
    }
  }
  catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
const searchCar = async(req,res)=>{
try{
 const {title} = req.query;
 if(!title){
  return res.status(400).json({
    success:false,
    message:"title is not written"
  })
 }
 const foundCar = await Car.find({title})
 if(foundCar.length === 0){
  return res.status(404).json({
    succes:false,
    message:"Car is not found"
  })
 }else{
  return res.status(200).json({
    succes:true,
    message:"Cars were found successfully",
    cars:foundCar
  })
 }
}
catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
module.exports = { postCars, getCars, getCarById, updateCar, deleteCar, searchCar };
