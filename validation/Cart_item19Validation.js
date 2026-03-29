const Joi = require("joi");

const validateCartItem = (cartItem) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    Ticket_id: Joi.number()
      .integer()
      .required(),

    Cart_id: Joi.number()
      .integer()
      .required(),

    createdAt: Joi.string()
      .isoDate()
      .optional(),

    updatedAt: Joi.string()
      .isoDate()
      .optional()
  });

  return schema.validate(cartItem);
};

module.exports = validateCartItem;
