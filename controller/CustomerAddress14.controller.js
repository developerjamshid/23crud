const { CustomerAddress, Customer, District, Region } = require("../models");


exports.createAddress = async (req, res) => {
  try {
    const address = await CustomerAddress.create(req.body);
    res.status(201).send(address);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getAllAddresses = async (req, res) => {
  try {
    const addresses = await CustomerAddress.findAll();
    res.status(200).send(addresses);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getAddressById = async (req, res) => {
  try {
    const address = await CustomerAddress.findByPk(req.params.id, {
      include: [
        {
          model: Customer,
          as: "customer"
        },
        {
          model: District,
          as: "district"
        },
        {
          model: Region,
          as: "region"
        }
      ],
    });
    if (!address) return res.status(404).send({ message: "Manzil topilmadi" });
    res.status(200).send(address);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
 

exports.updateAddress = async (req, res) => {
  try {
    const [updated] = await CustomerAddress.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedAddress = await CustomerAddress.findByPk(req.params.id);
      return res.status(200).send(updatedAddress);
    }
    res.status(404).send({ message: "Manzil topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteAddress = async (req, res) => {
  try {
    const deleted = await CustomerAddress.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Manzil o'chirildi" });
    }
    res.status(404).send({ message: "Manzil topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};