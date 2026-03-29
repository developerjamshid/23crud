module.exports = (sequelize, DataTypes) => {
  const Cart = sequelize.define("Cart", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    finished_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    status_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  });

  Cart.associate = (models) => {
    // Customer bilan
    Cart.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer"
    });

    // CartItem bilan
    Cart.hasMany(models.CartItem, {
      foreignKey: 'cart_id',
      as: 'items'
    });

    // TicketStatus bilan
    Cart.belongsTo(models.TicketStatus, {
      foreignKey: "status_id",
      as: "ticketStatus"
    });

    // Booking bilan
    Cart.hasMany(models.Booking, {
      foreignKey: 'cart_id',
      as: 'bookings'
    });
  };

  return Cart;
};