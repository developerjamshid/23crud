const Joi = require("joi");

const validateLang = (lang) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    name: Joi.string()
      .max(255)
      .required()
  });

  return schema.validate(lang);
};

module.exports = validateLang;
