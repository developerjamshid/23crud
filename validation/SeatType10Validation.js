const Joi = require("joi");

const validateSeatType = (seatType) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    name: Joi.string()
      .max(255)
      .required()
  });

  return schema.validate(seatType);
};

module.exports = validateSeatType;
