const { Ticket, Seat, CartItem, Event} = require("../models");


exports.createTicket = async (req, res) => {
  try {
    const ticket = await Ticket.create(req.body);
    res.status(201).send(ticket);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getTickets = async (req, res) => {
  try {
    const tickets = await Ticket.findAll();
    res.status(200).send(tickets);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id, {
      include: [
        { model: Event, as: "event" },
        { model: Seat, as: "seat" },
        { model: CartItem, as: "cartItems" }
      ]
    });

    if (!ticket) return res.status(404).send({ message: "Chipta topilmadi" });
    res.status(200).send(ticket);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateTicket = async (req, res) => {
  try {
    const [updated] = await Ticket.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedTicket = await Ticket.findByPk(req.params.id);
      return res.status(200).send(updatedTicket);
    }
    res.status(404).send({ message: "Chipta topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteTicket = async (req, res) => {
  try {
    const deleted = await Ticket.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Chipta o'chirildi" });
    }
    res.status(404).send({ message: "Chipta topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};