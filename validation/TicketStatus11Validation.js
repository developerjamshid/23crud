const Joi = require("joi");

const validateTicketStatus = (status) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    name: Joi.string()
      .max(255)
      .required()
  });

  return schema.validate(status);
};

module.exports = validateTicketStatus;
