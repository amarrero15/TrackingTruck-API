const db = require("../models");
const Drivers = db.drivers;
const sq = db.sequelize;
const Op = db.Sequelize.Op;
driversCtrl={};
/**
 * addDriver
 * Description: Insert a new driver into TT_Drivers table
 * Params:  name : String
 *          lastName:String,
 *          email:String,
 *          phoneNumber:String,
 *          description: String
 * Response: json data
 */
driversCtrl.addDriver = async(req, res)=>{
    try {
      const driver = {
        driverId:req.body.driverId, 
        name:req.body.name,
        lastName:req.body.lastName,
        email: req.body.email,
        phoneNumber:req.body.phoneNumber,
        description:req.body.description,
      };
  
      Drivers.create(driver)
      .then(data => {
        res.json({"driverId": data.driverId});
      })
      .catch(err => {
        console.log(err);
        res.status(500).send({
          message:
            err.message || "Some error occurred while creating the ."
        });
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }   
};
/**
 * getDrivers
 * Description: return all drivers into SDB_Categories table
 * Params: none
 * Response: json data
 */
driversCtrl.getDrivers = async (req, res)=>{
    try {
        drivers.findAll()
      .then(data => {
        res.json(data);
      })
      .catch(err => {
        res.status(500).send({
          message:
            err.message || "Some error occurred while retrieving ."
        });
      });
      } catch (error) {
        return res.status(500).json({ message: error.message });
      }
};
/**
 * getDriver
 * Description: return category info by categoryId
 * Params: categoryId 
 * Response: json data
 */
driversCtrl.getDriver = async (req,res)=>{
    try {
        const { id } = req.params;
        Drivers.findOne({where:{driverId:id}})
      .then(data => {
        res.json(data);
      })
      .catch(err => {
        res.status(500).send({
          message:
            err.message || "Some error occurred while retrieving ."
        });
      });
      } catch (error) {
        return res.status(500).json({ message: error.message });
      }
    /*await mysqlConnection.query('SELECT modalityId, description FROM ETM_WorkModality WHERE modalityId = ?', [id], (err, rows, fileds)=>{
        if(!err) {
            res.json(rows);
            } else {
            console.log(err);
            }
    });*/

}
/**
 * updateDriver
 * Description: Insert a new category into SDB_Categories table
 * Params:  categoryId: number
 *          name : String
 *          description: String
 * Response: json data
 */
driversCtrl.updateDriver = async (req, res) => {
  try {
    await Drivers.upsert({
        driverId:req.body.driverId, 
        name:req.body.name,
        lastName:req.body.lastName,
        email: req.body.email,
        phoneNumber:req.body.phoneNumber,
        description:req.body.description,
    })
    .then(([result, created]) => {
      res.json(result);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while updating ."
      });
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
/**
 * deleteDriver
 * Description: Insert a new category into SDB_Categories table
 * Params:  categoryId: number

 * Response: json data
 */
driversCtrl.deleteDriver =async (req, res)=>{
    try{
        const {id}=req.params;  
        await Drivers.destroy({
            where:{
                driverId: id
            }
        });
    }catch (error){
       return res.status(500).json({ message: error.message }); 
    }
};
module.exports= driversCtrl;