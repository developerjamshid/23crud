const Joi = require("joi");

const validateVenue_Types = (type) => {
  const schema = Joi.object({
    venueId: Joi.number().min(1).required(),
    typeId: Joi.number().min(1).required(),
  });
  return schema.validate(type);
};

module.exports = { validateVenue_Types };
