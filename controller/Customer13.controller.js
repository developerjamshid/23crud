const { Customer, Lang } = require("../models");


exports.create = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      phone,
      hashed_password,
      email,
      birth_date,
      gender,
      lang_id
    } = req.body;

    if (!first_name || !phone || !hashed_password) {
      return res.status(400).json({
        message: "first_name, phone va hashed_password majburiy"
      });
    }

    const customer = await Customer.create({
      first_name,
      last_name,
      phone,
      hashed_password,
      email,
      birth_date,
      gender,
      lang_id
    });

    res.status(201).json(customer);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message
    });
  }
};



exports.findAll = async (req, res) => {
  try {
    const customers = await Customer.findAll({});
    res.status(200).send(customers);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.findOne = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id, {
      include: [
        {
          model: Lang,
          as: "lang",
        }
      ]
    });

    if (!customer) {
      return res.status(404).send({ message: "Mijoz topilmadi" });
    }

    res.status(200).send(customer);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
 

exports.update = async (req, res) => {
  try {
    const [updated] = await Customer.update(req.body, {
      where: { id: req.params.id }
    });

    if (updated) {
      const updatedCustomer = await Customer.findByPk(req.params.id);
      return res.status(200).send(updatedCustomer);
    }
    throw new Error('Mijoz topilmadi');
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.delete = async (req, res) => {
  try {
    const deleted = await Customer.destroy({
      where: { id: req.params.id }
    });

    if (deleted) {
      return res.status(200).send({ message: "Mijoz o'chirildi!" });
    }
    throw new Error("Mijoz topilmadi");
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
