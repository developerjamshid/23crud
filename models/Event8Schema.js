module.exports = (sequelize, DataTypes) => {
  const Event = sequelize.define("Event", {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    photo: {
      type: DataTypes.STRING,
      allowNull: true
    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: true
    },
    start_time: {
      type: DataTypes.TIME,
      allowNull: true
    },
    finish_date: {
      type: DataTypes.DATE,
      allowNull: true
    },
    finish_time: {
      type: DataTypes.TIME,
      allowNull: true
    },
    info: {
      type: DataTypes.STRING,
      allowNull: true
    },
    event_type_id: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    human_category_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    venue_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    lang_id: {
      type: DataTypes.SMALLINT,
      allowNull: false
    },
    release_date: {
      type: DataTypes.DATE,
      allowNull: true
    }
  });

  Event.associate = (models) => {
    Event.belongsTo(models.HumanC7, { foreignKey: "human_category_id", as: "humanCategory" });
    Event.belongsTo(models.Venue, { foreignKey: "venue_id", as: "venue" });
    Event.belongsTo(models.Lang, { foreignKey: "lang_id", as: "lang" });
  };

  return Event;
};
