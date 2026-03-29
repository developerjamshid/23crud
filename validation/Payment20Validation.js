const Joi = require("joi");

const validateRegion = (region) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    name: Joi.string()
      .max(255)
      .required()
  });

  return schema.validate(region);
};

module.exports = validateRegion;
