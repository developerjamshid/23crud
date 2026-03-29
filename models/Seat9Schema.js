module.exports = (sequelize, DataTypes) => {
  const Seat = sequelize.define("Seat", {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    sector: {
      type: DataTypes.STRING,
      allowNull: true
    },
    row_number: {
      type: DataTypes.STRING,
      allowNull: true
    },
    number: {
      type: DataTypes.STRING,
      allowNull: true
    },
    venue_id: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    seat_type_id: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    location_in_schema: {
      type: DataTypes.STRING,
      allowNull: true
    }
  });

  Seat.associate = (models) => {
    Seat.belongsTo(models.Venue, {
      foreignKey: "venue_id",
      as: "venue"
    });

    Seat.belongsTo(models.SeatType, {
      foreignKey: "seat_type_id",
      as: "seatType"
    });
  };

  return Seat;
};
