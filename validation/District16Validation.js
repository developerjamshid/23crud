const Joi = require("joi");

const validateDistrict = (district) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    name: Joi.string()
      .max(255)
      .required(),

    Region_Id: Joi.string()
      .max(255)
      .required()
  });

  return schema.validate(district);
};

module.exports = validateDistrict;
