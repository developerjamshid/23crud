const { Seat,Venue } = require("../models");


exports.createSeat = async (req, res) => {
  try {
    const seat = await Seat.create(req.body);
    res.status(201).send(seat);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getSeats = async (req, res) => {
  try {
    const seats = await Seat.findAll();
    res.status(200).send(seats);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
 

exports.getSeatById = async (req, res) => {
  try {
    const seat = await Seat.findByPk(req.params.id, {
      include: [
        { model: Venue, as: "venue" }
      ]
    });
    
    if (!seat) return res.status(404).send({ message: "O'rindiq topilmadi" });
    res.status(200).send(seat);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateSeat = async (req, res) => {
  try {
    const [updated] = await Seat.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedSeat = await Seat.findByPk(req.params.id);
      return res.status(200).send(updatedSeat);
    }
    res.status(404).send({ message: "O'rindiq topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteSeat = async (req, res) => {
  try {
    const deleted = await Seat.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "O'rindiq o'chirildi" });
    }
    res.status(404).send({ message: "O'rindiq topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};