const { HumanC7,Event } = require("../models");


exports.createHumanCategory = async (req, res) => {
  try {
    const humanCategory = await HumanC7.create(req.body);
    res.status(201).send(humanCategory);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getHumanCategories = async (req, res) => {
  try {
    const categories = await HumanC7.findAll();
    res.status(200).send(categories);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getHumanCategoryById = async (req, res) => {
  try {
    const category = await HumanC7.findByPk(req.params.id, {
      include: [
        { model: Event, as: "events" }
      ]
    });
    
  
    if (!category) return res.status(404).send({ message: "Kategoriya topilmadi" });
    res.status(200).send(category);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateHumanCategory = async (req, res) => {
  try {
    const [updated] = await HumanC7.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedCategory = await HumanC7.findByPk(req.params.id);
      return res.status(200).send(updatedCategory);
    }
    res.status(404).send({ message: "Kategoriya topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteHumanCategory = async (req, res) => {
  try {
    const deleted = await HumanC7.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Kategoriya o'chirildi" });
    }
    res.status(404).send({ message: "Kategoriya topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};