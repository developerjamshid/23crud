const { SeatType } = require("../models");


exports.createSeatType = async (req, res) => {
  try {
    const seatType = await SeatType.create(req.body);
    res.status(201).send(seatType);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getSeatTypes = async (req, res) => {
  try {
    const seatTypes = await SeatType.findAll();
    res.status(200).send(seatTypes);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getSeatTypeById = async (req, res) => {
  try {
    const seatType = await SeatType.findByPk(req.params.id);
    if (!seatType) return res.status(404).send({ message: "O'rindiq turi topilmadi" });
    res.status(200).send(seatType);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateSeatType = async (req, res) => {
  try {
    const [updated] = await SeatType.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedType = await SeatType.findByPk(req.params.id);
      return res.status(200).send(updatedType);
    }
    res.status(404).send({ message: "O'rindiq turi topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteSeatType = async (req, res) => {
  try {
    const deleted = await SeatType.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "O'rindiq turi o'chirildi" });
    }
    res.status(404).send({ message: "O'rindiq turi topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};