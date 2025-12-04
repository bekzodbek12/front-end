const { House } = require("../model/houseSchema");

const postHouse = async (req, res) => {
  try {
    const { region, city, house_number, street, family_members, location } =
      req.body;
    const newHouse = new House({
      region,
      city,
      house_number,
      street,
      family_members,
      location,
    });
    await newHouse.save();
    return res.status(201).json({
      succes: true,
      message: "House was posted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const getHouse = async (req, res) => {
  try {
    const allHouses = await House.find({});
    if (allHouses.length > 0) {
      return res.status(200).json({
        success: true,
        message: "Houses were gotten successfully",
        houses: allHouses,
      });
    }
    return res.status(400).json({
      success: false,
      message: "There are no houses",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const deleteHouse = async (req, res) => {
  try {
    const id = req.params.id;
    const foundHouse = await House.findByIdAndDelete(id);
    if (foundHouse) {
      return res.status(200).json({
        success: true,
        message: "House was deleted successfully",
      });
    }
    return res.status(404).json({
      success: false,
      message: "House is not defined",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const updateHouse = async (req, res) => {
  try {
    const id = req.params.id;
    const { region, city, house_number, street, family_members, location } =
      req.body;
    const foundHouse = await House.findByIdAndUpdate(
      id,
      {
        region,
        city,
        house_number,
        street,
        family_members,
        location,
      },
      {
        new: true,
      }
    );
    if (foundHouse) {
      return res.status(200).json({
        succes: true,
        message: "House was updated successfully",
        car: foundHouse,
      });
    }
    return res.status(404).json({
      success: false,
      message: "House is not defined",
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const searchHouse = async(req,res)=>{
    try{
    const {city,region,house_number} = req.query;
    if(!city && !region && !house_number){
  return res.status(400).json({
    success:false,
    message:"Something went wrong"
  })
 }
 const filter = {};

    if (city) {
      filter.city = city;
    }
    if (region){ 
      filter.region = region;
    }
    if (house_number){
       filter.house_number = house_number;
      }

    const foundHouse = await House.find(filter);

 if(foundHouse.length === 0){
  return res.status(404).json({
    succes:false,
    message:"House is not found"
  })
 }else{
  return res.status(200).json({
    succes:true,
    message:"Houses were found successfully",
    houses:foundHouse,

  })
 }
    }
    catch {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
const getById = async(req,res)=>{
  try{
   const id = req.params.id;
   const foundHouse = await House.findById(id)
   if(foundHouse){
    return res.status(200).json({
      succes:true,
      message:"User found successfully"
    })
   }
   return  res.status(404).json({
      succes:false,
      message:"User is not found"
    })
  }
  catch{
return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
module.exports = { postHouse, getHouse,updateHouse, deleteHouse, searchHouse, searchHouse, getById };
