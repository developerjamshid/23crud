const { PaymentMethod ,Booking} = require("../models");


exports.createPaymentMethod = async (req, res) => {
  try {
    const paymentMethod = await PaymentMethod.create(req.body);
    res.status(201).send(paymentMethod);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getPaymentMethods = async (req, res) => {
  try {
    const methods = await PaymentMethod.findAll();
    res.status(200).send(methods);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getPaymentMethodById = async (req, res) => {
  try {
    const method = await PaymentMethod.findByPk(req.params.id, {
      include: [
        { model: Booking, as: "bookings" }
      ]
    });
    
    if (!method) return res.status(404).send({ message: "To'lov turi topilmadi" });
    res.status(200).send(method);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updatePaymentMethod = async (req, res) => {
  try {
    const [updated] = await PaymentMethod.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedMethod = await PaymentMethod.findByPk(req.params.id);
      return res.status(200).send(updatedMethod);
    }
    res.status(404).send({ message: "To'lov turi topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deletePaymentMethod = async (req, res) => {
  try {
    const deleted = await PaymentMethod.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "To'lov turi o'chirildi" });
    }
    res.status(404).send({ message: "To'lov turi topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};