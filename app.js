const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { sequelize } = require("./models");
const setupSwagger = require("./swagger/swagger");


const Admin17Route = require("./routes/Admin17Route");
const Booking22Route = require("./routes/Booking22Route");
const Cart_item19Route = require("./routes/Cart_item19Route");
const Cart18Route = require("./routes/Cart18Route");
const CustomerAddress = require("./routes/CustomerAddress14Route");
const CustomerCard = require("./routes/CustomerCard15Route");
const Delivery = require("./routes/Delivery21Route");
const District16Route = require("./routes/District16Route");
const Event = require("./routes/Event8Route");
const HumanC7 = require("./routes/HumanCategoryRoute");
const Lang4 = require("./routes/Lang4Route");
const Customer13 = require("./routes/Customer13Route");
const Payment20 = require("./routes/Payment20Route");
const Region5 = require("./routes/Region5Route");
const Seat9Route = require("./routes/Seat9Route");
const SeatType = require("./routes/SeatType10Route");
const Ticket12 = require("./routes/Ticket12Route");
const TicketStatus11 = require("./routes/TicketStatus11Route");
const types1Route = require("./routes/types1Route");
const Venue6 = require("./routes/Venue6Route");
const venuePhoto = require("./routes/venuePhoto3Route");
const venuType = require("./routes/venueTypes2Route");




dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.use("/admins", Admin17Route); 
app.use("/bookings", Booking22Route); 
app.use("/items", Cart_item19Route); 
app.use("/carts", Cart18Route);
app.use("/customers", Customer13);
app.use("/customerAddressess", CustomerAddress);
app.use("/customerCards", CustomerCard);
app.use("/deliveries", Delivery);
app.use("/districts", District16Route);
app.use("/events", Event);
app.use("/humans", HumanC7);
app.use("/langs", Lang4);
app.use("/payments", Payment20);
app.use("/regions", Region5);
app.use("/seatTypes", SeatType);
app.use("/tickets", Ticket12);
app.use("/seats", Seat9Route);
app.use("/ticketStatuses", TicketStatus11);
app.use("/types", types1Route);
app.use("/venues", Venue6);
app.use("/venuePhotos", venuePhoto);
app.use("/venue_type", venuType);




setupSwagger(app);

sequelize.sync().then(() => {
  console.log("Bazaga ulandi");
  app.listen(PORT, () => {
    console.log(`Server: http://localhost:${PORT}`);
    console.log(`Swagger: http://localhost:${PORT}/api-docs`);
  });
}).catch(err => {
  console.error("Baza xatosi:", err);
});
