module.exports = (sequelize, DataTypes) => {
  const CartItem = sequelize.define("CartItem", {
    id: { 
      type: DataTypes.INTEGER, 
      primaryKey: true,  
      autoIncrement: true 
    },
    Ticket_id: { 
      type: DataTypes.INTEGER  
    },
    cart_id: {
      type: DataTypes.INTEGER
    }
  });

  CartItem.associate = (models) => {

    // 🔗 Cart bilan bog‘lanish
    CartItem.belongsTo(models.Cart, {
      foreignKey: "cart_id",
      as: "cart"
    });

    // 🔗 Ticket bilan bog‘lanish
    CartItem.belongsTo(models.Ticket, {
      foreignKey: "Ticket_id",
      as: "ticket"
    });

  };

  return CartItem;
};