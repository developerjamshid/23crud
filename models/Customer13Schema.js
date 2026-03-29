module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define("Customer", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    first_name: { type: DataTypes.STRING },
    last_name: { type: DataTypes.STRING },
    phone: { type: DataTypes.STRING },
    hashed_password: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING },
    birth_date: { type: DataTypes.DATE },
    gender: { type: DataTypes.STRING },
    lang_id: { type: DataTypes.INTEGER },
    hashed_refresh_token: { type: DataTypes.STRING }
  });

  Customer.associate = (models) => {
    Customer.belongsTo(models.Lang, {
      foreignKey: "lang_id",
      as: "lang"
    });
    Customer.hasMany(models.CustomerAddress, {
      foreignKey: "customer_id",
      as: "addresses"
    });
    Customer.hasMany(models.CustomerCard, {
      foreignKey: "customer_id",
      as: "cards"
    });
  };

  return Customer;
};
