const { Cart, Customer, TicketStatus } = require('../models');


exports.createCart = async (req, res) => {
  try {
    const cart = await Cart.create(req.body);
    res.status(201).send(cart);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
};


exports.getCarts = async (req, res) => {
  try {
    const carts = await Cart.findAll();
    res.send(carts);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getCartById = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id, {
      include: [
        {
          model: Customer,
          as: "customer"
        },
        {
          model: TicketStatus,
          as: "ticketStatus"
        }
      ]
    });

    if (!cart) {
      return res.status(404).json({ message: "Cart topilmadi" });
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
 

exports.updateCart = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id);
    if (!cart) return res.status(404).send({ message: "Savat topilmadi" });

    await cart.update(req.body);
    res.send(cart);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
};


exports.deleteCart = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id);
    if (!cart) return res.status(404).send({ message: "Savat topilmadi" });

    await cart.destroy();
    res.send({ message: "Savat o'chirildi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};