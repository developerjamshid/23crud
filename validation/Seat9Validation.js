const Joi = require("joi");

const validateSeat = (seat) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    sector: Joi.string()
      .max(50)
      .allow(null, ''),

    row_number: Joi.string()
      .max(50)
      .allow(null, ''),

    number: Joi.string()
      .max(50)
      .allow(null, ''),

    venue_id: Joi.number()
      .integer()
      .required(),

    location_in_schema: Joi.string()
      .max(255)
      .allow(null, ''),  
  });

  return schema.validate(seat);
};

module.exports = validateSeat;
