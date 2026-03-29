const Joi = require("joi");

const validateCart = (cart) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    Ticket_id: Joi.number()
      .integer()
      .required(),

    customer_id: Joi.number()
      .integer()
      .required(),

    createdAt: Joi.string()
      .isoDate()
      .optional(),

    fineshedAt: Joi.string()
      .isoDate()
      .allow(null, '')
      .optional(),

    Status_id: Joi.number()
      .integer()
      .required()
  });

  return schema.validate(cart);
};

module.exports = validateCart;
