const { TicketStatus, Booking } = require("../models");


exports.createStatus = async (req, res) => {
  try {
    const status = await TicketStatus.create(req.body);
    res.status(201).send(status);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getStatuses = async (req, res) => {
  try {
    const statuses = await TicketStatus.findAll();
    res.status(200).send(statuses);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getStatusById = async (req, res) => {
  try {
    const status = await TicketStatus.findByPk(req.params.id, {
      include: [
        {model: Booking, as: "bookings"}
      ]
    });

    if (!status) return res.status(404).send({ message: "Holat topilmadi" });
    res.status(200).send(status);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateStatus = async (req, res) => {
  try {
    const [updated] = await TicketStatus.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedStatus = await TicketStatus.findByPk(req.params.id);
      return res.status(200).send(updatedStatus);
    }
    res.status(404).send({ message: "Holat topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteStatus = async (req, res) => {
  try {
    const deleted = await TicketStatus.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Holat o'chirildi" });
    }
    res.status(404).send({ message: "Holat topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};