const Sequelize = require("sequelize");
const sequelize = require("../config/database");

// ================= MODELLAR =================
const Admin = require("./Admin17Schema")(sequelize, Sequelize);
const Booking = require("./Booking22Schema")(sequelize, Sequelize);
const CartItem = require("./Cart_item19Schema")(sequelize, Sequelize);
const Cart = require("./Cart18Schema")(sequelize, Sequelize);
const CustomerAddress = require("./CustomerAddress14Schema")(sequelize, Sequelize);
const CustomerCard = require("./CustomerCard15Schema")(sequelize, Sequelize);
const DeliveryMethod = require("./Delivery21Schema")(sequelize, Sequelize);
const District = require("./District16Schema")(sequelize, Sequelize);
const Event = require("./Event8Schema")(sequelize, Sequelize);
const HumanC7 = require("./HumanCategorySchema")(sequelize, Sequelize);
const Lang = require("./Lang4Schema")(sequelize, Sequelize);
const Customer = require("./Customer13Schema")(sequelize, Sequelize);
const PaymentMethod = require("./Payment20Schema")(sequelize, Sequelize);
const Region = require("./Region5Schema")(sequelize, Sequelize);
const Seat = require("./Seat9Schema")(sequelize, Sequelize);
const SeatType = require("./SeatType10Schema")(sequelize, Sequelize);
const Ticket = require("./Ticket12Schema")(sequelize, Sequelize);
const TicketStatus = require("./TicketStatus11Schema")(sequelize, Sequelize);
const Types = require("./typesSchema1")(sequelize, Sequelize);
const Venue = require("./Venue6Schema")(sequelize, Sequelize);
const VenuePhoto = require("./venuePhoto3Schema")(sequelize, Sequelize);
const VenueTypes = require("./venueTypes2Schema")(sequelize, Sequelize);

Object.values({
  Admin, Booking, CartItem, Cart, CustomerAddress, CustomerCard,
  DeliveryMethod, District, Event, HumanC7, Lang, Customer,
  PaymentMethod, Region, Seat, SeatType, Ticket, TicketStatus,
  Types, Venue, VenuePhoto, VenueTypes
}).forEach(model => {
  if (model.associate) model.associate(sequelize.models);
});


module.exports = {
  sequelize,
  Sequelize,
  Admin, Booking, CartItem, Cart, CustomerAddress, CustomerCard,
  DeliveryMethod, District, Event, HumanC7, Lang, Customer,
  PaymentMethod, Region, Seat, SeatType, Ticket, TicketStatus,
  Types, Venue, VenuePhoto,
  VenueTypes
};
