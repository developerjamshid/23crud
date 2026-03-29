const Joi = require("joi");

const validateDeliveryMethod = (method) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    name: Joi.string()
      .max(255)
      .required()
  });

  return schema.validate(method);
};

module.exports = validateDeliveryMethod;
