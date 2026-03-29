const { Lang,Customer } = require("../models");


exports.createLang = async (req, res) => {
  try {
    const lang = await Lang.create(req.body);
    res.status(201).send(lang);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getLangs = async (req, res) => {
  try {
    const langs = await Lang.findAll();
    res.status(200).send(langs);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getLangById = async (req, res) => {
  try {
    const lang = await Lang.findByPk(req.params.id, {
      include: [
        { model: Customer, as: "customers" },
       
      ]
    });
        if (!lang) return res.status(404).send({ message: "Til topilmadi" });
    res.status(200).send(lang);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateLang = async (req, res) => {
  try {
    const [updated] = await Lang.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedLang = await Lang.findByPk(req.params.id);
      return res.status(200).send(updatedLang);
    }
    res.status(404).send({ message: "Til topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteLang = async (req, res) => {
  try {
    const deleted = await Lang.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Til o'chirildi" });
    }
    res.status(404).send({ message: "Til topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};