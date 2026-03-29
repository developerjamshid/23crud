module.exports = (sequelize, DataTypes) => {
  const CustomerAddress = sequelize.define("CustomerAddress", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    customer_id: { type: DataTypes.INTEGER },
    name: { type: DataTypes.STRING },
    country: { type: DataTypes.STRING },
    Region_id: { type: DataTypes.INTEGER },
    District_id: { type: DataTypes.INTEGER },
    street: { type: DataTypes.STRING },
    house: { type: DataTypes.STRING },
    flat: { type: DataTypes.STRING },
    location: { type: DataTypes.STRING },
    post_index: { type: DataTypes.STRING },
    info: { type: DataTypes.STRING }
  });

  CustomerAddress.associate = (models) => {
    CustomerAddress.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer"
    });
    CustomerAddress.belongsTo(models.District, {
      foreignKey: "District_id",
      as: "district"
    });
    CustomerAddress.belongsTo(models.Region, {
      foreignKey: "Region_id",
      as: "region"
    });
  };

  return CustomerAddress;
};