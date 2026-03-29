const { Region,District } = require("../models");


exports.createRegion = async (req, res) => {
  try {
    const region = await Region.create(req.body);
    res.status(201).send(region);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
}; 


exports.getRegions = async (req, res) => {
  try {
    const regions = await Region.findAll();
    res.status(200).send(regions);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getRegionById = async (req, res) => {
  try {
    const region = await Region.findByPk(req.params.id);
    
    if (!region) return res.status(404).send({ message: "Viloyat topilmadi" });
    res.status(200).send(region);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateRegion = async (req, res) => {
  try {
    const [updated] = await Region.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedRegion = await Region.findByPk(req.params.id);
      return res.status(200).send(updatedRegion);
    }
    res.status(404).send({ message: "Viloyat topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteRegion = async (req, res) => {
  try {
    const deleted = await Region.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Viloyat o'chirildi" });
    }
    res.status(404).send({ message: "Viloyat topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};