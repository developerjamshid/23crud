const { DeliveryMethod, } = require("../models");


exports.createDeliveryMethod = async (req, res) => {
  try {
    const deliveryMethod = await DeliveryMethod.create(req.body);
    res.status(201).send(deliveryMethod);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getDeliveryMethods = async (req, res) => {
  try {
    const methods = await DeliveryMethod.findAll();
    res.status(200).send(methods);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getDeliveryMethodById = async (req, res) => {
  try {
    const method = await DeliveryMethod.findByPk(req.params.id);
    
    if (!method) return res.status(404).send({ message: "Topilmadi" });
    res.status(200).send(method);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateDeliveryMethod = async (req, res) => {
  try {
    const [updated] = await DeliveryMethod.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedMethod = await DeliveryMethod.findByPk(req.params.id);
      return res.status(200).send(updatedMethod);
    }
    res.status(404).send({ message: "Topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteDeliveryMethod = async (req, res) => {
  try {
    const deleted = await DeliveryMethod.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "O'chirildi" });
    }
    res.status(404).send({ message: "Topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};