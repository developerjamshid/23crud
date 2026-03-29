const Joi = require("joi");

const validateVenue = (venue) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    name: Joi.string()
      .max(255)
      .required(),

    address: Joi.string()
      .max(500)
      .required(),

    location: Joi.string()
      .max(255)
      .required(),

    site: Joi.string()
      .max(255)
      .required(),

    phono: Joi.string()
      .max(50)
      .required(),

    schema: Joi.string()
      .max(255)
      .required(),

    Region_Id: Joi.number()
      .integer()
      .required(),

    District_Id: Joi.number()
      .integer()
      .required()
  });

  return schema.validate(venue);
};

module.exports = validateVenue;
