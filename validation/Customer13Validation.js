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
      birth_date: { type: DataTypes.STRING },
      gender: { type: DataTypes.STRING },
      Lang_id: { type: DataTypes.INTEGER },
      hashed_refresh_token: { type: DataTypes.STRING }
   
    });
    return Customer;
  };