module.exports = (sequelize, DataTypes) => {
  const CustomerCard = sequelize.define("CustomerCard", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    name: { type: DataTypes.STRING },
    phone: { type: DataTypes.STRING },
    number: { type: DataTypes.STRING },
    year: { type: DataTypes.STRING },
    month: { type: DataTypes.STRING },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
    is_main: { type: DataTypes.BOOLEAN, defaultValue: false }
  });

  CustomerCard.associate = (models) => {
    CustomerCard.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer"
    });
  };

  return CustomerCard;
};