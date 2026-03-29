const { Types } = require("../models");


exports.createType = async (req, res) => {
  try {
    const type = await Types.create(req.body);
    res.status(201).send(type);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getTypes = async (req, res) => {
  try {
    const types = await Types.findAll();
    res.status(200).send(types);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getTypeById = async (req, res) => {
  try {
    const type = await Types.findByPk(req.params.id);
    if (!type) return res.status(404).send({ message: "Tur topilmadi" });
    res.status(200).send(type);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateType = async (req, res) => {
  try {
    const [updated] = await Types.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedType = await Types.findByPk(req.params.id);
      return res.status(200).send(updatedType);
    }
    res.status(404).send({ message: "Tur topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteType = async (req, res) => {
  try {
    const deleted = await Types.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Tur o'chirildi" });
    }
    res.status(404).send({ message: "Tur topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};