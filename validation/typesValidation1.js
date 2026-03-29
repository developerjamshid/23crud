const Joi = require("joi");

const validateTypes = (type) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    name: Joi.string()
      .max(255)
      .required()
  });

  return schema.validate(type);
};

module.exports = validateTypes;
