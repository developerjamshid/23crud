const Joi = require("joi");

const validateHumanC7 = (humanC7) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    name: Joi.string()
      .max(255)
      .required(),

    Event_id: Joi.number()
      .integer()
      .required()
  });

  return schema.validate(humanC7);
};

module.exports = validateHumanC7;
