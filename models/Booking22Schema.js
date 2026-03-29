module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define("Booking",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      cart_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      payment_method_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      delivery_method_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      discount_coupon_id: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      status_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
    },
    {
      underscored: true,
      timestamps: true
    },
  );
  Booking.associate = (models) => {
    Booking.belongsTo(models.Cart, {
      foreignKey: "cart_id",
      as: "cart"
    });

    Booking.belongsTo(models.PaymentMethod, {
      foreignKey: "payment_method_id",
      as: "paymentMethod"
    });

    Booking.belongsTo(models.DeliveryMethod, {
      foreignKey: "delivery_method_id",
      as: "deliveryMethod"
    });

    Booking.belongsTo(models.TicketStatus, {
      foreignKey: "status_id",
      as: "ticketStatus"
    });
  };

  return Booking;
};
