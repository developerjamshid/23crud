module.exports = (sequelize, DataTypes) => {
  const SeatType = sequelize.define("SeatType", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false  
    },
  });

  SeatType.associate = (models) => {

    // SeatType -> Seat (1 : many)
    SeatType.hasMany(models.Seat, {
      foreignKey: "seat_type_id",
      as: "seats"
    });

  };

  return SeatType;
};
