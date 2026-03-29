const { CartItem, Ticket, Cart } = require('../models');

// CREATE
exports.createCartItem = async (req, res) => {
  try {
    const item = await CartItem.create(req.body);
    res.status(201).send(item);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
};

// GET ALL
exports.getCartItems = async (req, res) => {
  try {
    const items = await CartItem.findAll({
      attributes: ['id', 'Ticket_id', 'cart_id'] // faqat kerakli ustunlar
    });
    res.status(200).send(items);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// GET BY ID
exports.getCartItemById = async (req, res) => {
  try {
    const item = await CartItem.findByPk(req.params.id, {
      attributes: ['id', 'Ticket_id', 'cart_id'], // faqat kerakli ustunlar
      include: [
        {
          model: Ticket,
          as: 'ticket',
          attributes: ['id'] // faqat Ticket ID
        },
        {
          model: Cart,
          as: 'cart',
          attributes: ['id'] // faqat Cart ID
        }
      ]
    });

    if (!item) {
      return res.status(404).send({ message: "Ma'lumot topilmadi" });
    }

    res.status(200).send(item);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// UPDATE
exports.updateCartItem = async (req, res) => {
  try {
    const item = await CartItem.findByPk(req.params.id);
    if (!item) return res.status(404).send({ message: "Topilmadi" });
    await item.update(req.body);
    res.status(200).send(item);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
};

// DELETE
exports.deleteCartItem = async (req, res) => {
  try {
    const item = await CartItem.findByPk(req.params.id);
    if (!item) return res.status(404).send({ message: "Topilmadi" });
    await item.destroy();
    res.status(200).send({ message: "Muvaffaqiyatli o'chirildi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};