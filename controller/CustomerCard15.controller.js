const { CustomerCard,Customer } = require("../models");


exports.createCard = async (req, res) => {
  try {
    const card = await CustomerCard.create(req.body);
    res.status(201).send(card);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getCards = async (req, res) => {
  try {
    const cards = await CustomerCard.findAll();
    res.status(200).send(cards);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
}; 


exports.getCardById = async (req, res) => {
  try {
    const card = await CustomerCard.findByPk(req.params.id, {
      include: [
        { model: Customer, as: "customer" }
      ]
    });
        if (!card) return res.status(404).send({ message: "Karta topilmadi" });
    res.status(200).send(card);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateCard = async (req, res) => {
  try {
    const [updated] = await CustomerCard.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedCard = await CustomerCard.findByPk(req.params.id);
      return res.status(200).send(updatedCard);
    }
    res.status(404).send({ message: "Karta topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteCard = async (req, res) => {
  try {
    const deleted = await CustomerCard.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Karta o'chirildi" });
    }
    res.status(404).send({ message: "Karta topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};