module.exports = (sequelize, Sequelize) => {
    const categories = sequelize.define("TT_Drivers", {
      driverId: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true
      },

      name: {
        type: Sequelize.STRING
      },
      lastName: {
        type: Sequelize.STRING
      }
      ,email: {
        type: Sequelize.STRING
      }
      ,phoneNumber: {
        type: Sequelize.STRING
      }
    },
    {
      freezeTableName: true,
      timestamps: false 
    }
    );
  
    return categories;
  };