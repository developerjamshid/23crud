const Joi = require("joi");

const validateEvent = (event) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    name: Joi.string()
      .max(255)
      .required(),

    photo: Joi.string()
      .max(255)
      .allow(null, ''),

    start_date: Joi.string()
      .isoDate()
      .allow(null, ''),

    start_time: Joi.string()
      .max(10)
      .allow(null, ''),

    finish_date: Joi.string()
      .isoDate()
      .allow(null, ''),

    finish_time: Joi.string()
      .max(10)
      .allow(null, ''),

    info: Joi.string()
      .max(500)
      .allow(null, ''),

    event_type_id: Joi.string()
      .max(50)
      .required(),

    human_category_id: Joi.string()
      .max(50)
      .required(),

    venue_id: Joi.string()
      .max(50)
      .required(),

    lang_id: Joi.number()
      .integer()
      .required(),

    release_date: Joi.string()
      .isoDate()
      .allow(null, '')
  });

  return schema.validate(event);
};

module.exports = validateEvent;
