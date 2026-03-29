module.exports = (sequelize, DataTypes) => {
  const Venue = sequelize.define("Venue", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false
    },
    site: {
      type: DataTypes.STRING,
      allowNull: false
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false
    },
    schema: {
      type: DataTypes.STRING,
      allowNull: false
    },
    Region_Id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    District_Id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
  });

  Venue.associate = (models) => {
    Venue.hasMany(models.VenuePhoto, { foreignKey: "venueId", as: "venuePhotos" });
    Venue.hasMany(models.Event, { foreignKey: "venue_id", as: "events" });
    Venue.hasMany(models.Seat, { foreignKey: "venue_id", as: "seats" });
    Venue.belongsTo(models.Region, { foreignKey: "Region_Id", as: "region" });
    Venue.belongsTo(models.District, { foreignKey: "District_Id", as: "district" });
  };

  return Venue;
};
