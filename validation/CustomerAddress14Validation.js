const Joi = require("joi");

const validateCustomerAddress = (address) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    Customer_id: Joi.number()
      .integer()
      .required(),

    name: Joi.string()
      .max(255)
      .required(),

    Region_id: Joi.number()
      .integer()
      .required(),

    District_id: Joi.number()
      .integer()
      .required(),

    street: Joi.string()
      .max(255)
      .required(),

    house: Joi.string()
      .max(50)
      .required(),

    flat: Joi.string()
      .max(50)
      .allow(null, ''),

    location: Joi.string()
      .max(255)
      .allow(null, ''),

    post_index: Joi.string()
      .max(20)
      .allow(null, ''),

    info: Joi.string()
      .max(500)
      .allow(null, '')
  });

  return schema.validate(address);
};

module.exports = validateCustomerAddress;
