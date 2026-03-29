const Joi = require("joi");

const validateCustomerCard = (card) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    Customer_id: Joi.number()
      .integer()
      .required(),

    name: Joi.string()
      .max(255)
      .allow(null, ''),

    phone: Joi.string()
      .max(20)
      .allow(null, ''),

    number: Joi.string()
      .max(20)
      .allow(null, ''),

    year: Joi.string()
      .max(4)
      .allow(null, ''),

    month: Joi.string()
      .max(2)
      .allow(null, ''),

    is_active: Joi.string()
      .valid('0', '1')
      .allow(null, ''),

    is_main: Joi.string()
      .valid('0', '1')
      .allow(null, '')
  });

  return schema.validate(card);
};

module.exports = validateCustomerCard;
