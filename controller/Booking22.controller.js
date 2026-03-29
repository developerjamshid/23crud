const { Booking, Cart, PaymentMethod, DeliveryMethod, TicketStatus } = require('../models');


exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).send(booking);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
};


exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll();
    res.send(bookings);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [
        { model: Cart, as: 'cart' },
        { model: PaymentMethod, as: 'paymentMethod' },
        { model: DeliveryMethod, as: 'deliveryMethod' },
        { model: TicketStatus, as: 'ticketStatus' },
      ]
    });

    if (!booking) {
      return res.status(404).send({ message: "Booking topilmadi" });
    }

    res.status(200).send(booking);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).send({ message: "Booking topilmadi" });

    await booking.update(req.body);
    res.send(booking);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
};


exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).send({ message: "Booking topilmadi" });

    await booking.destroy();
    res.send({ message: "Booking o'chirildi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};