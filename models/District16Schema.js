
module.exports = (sequelize, DataTypes) => {
    const District = sequelize.define("District", {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false  
      }, 
      Region_Id: {
        type: DataTypes.INTEGER,
        allowNull: false  
      },
  
    });
    District.associate = (models) => {

      // District -> CustomerAddress (1 : many)
      District.hasMany(models.CustomerAddress, {
        foreignKey: "District_id",
        as: "customerAddresses"
      });
    
      // District -> Region (many : 1)
      District.belongsTo(models.Region, {
        foreignKey: "Region_Id",
        as: "region" 
      });
    
    };
    
     

    return District

  };
  