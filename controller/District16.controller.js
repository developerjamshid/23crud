const { District,Region,CustomerAddress } = require("../models");


exports.createDistrict = async (req, res) => {
  try {
    const district = await District.create(req.body);
    res.status(201).send(district);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getDistricts = async (req, res) => {
  try {
    const districts = await District.findAll();
    res.status(200).send(districts);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getDistrictById = async (req, res) => {
  try {
    const district = await District.findByPk(req.params.id, {
      include: [
        { model: Region, as: "region" },
        { model: CustomerAddress, as: "customerAddresses" }
      ]
    });

    if (!district) return res.status(404).send({ message: "Tuman topilmadi" });
    res.status(200).send(district);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateDistrict = async (req, res) => {
  try {
    const [updated] = await District.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedDistrict = await District.findByPk(req.params.id);
      return res.status(200).send(updatedDistrict);
    }
    res.status(404).send({ message: "Tuman topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteDistrict = async (req, res) => {
  try {
    const deleted = await District.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Tuman o'chirildi" });
    }
    res.status(404).send({ message: "Tuman topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};