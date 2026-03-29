module.exports = (sequelize, DataTypes) => {
  const HumanC7 = sequelize.define("HumanC7", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    start_age: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    finish_age: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    gender: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    tableName: "HumanC7s"
  });

  HumanC7.associate = (models) => {
    HumanC7.hasMany(models.Event, {
      foreignKey: "human_category_id",
      as: "events"
    });
  };

  return HumanC7;
};
