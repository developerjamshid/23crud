const Joi = require("joi");

const validateVenuePhoto = (photo) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    venue_Id: Joi.integer().integer().required(),

    url: Joi.string().max(500),
  });

  return schema.validate(photo);
};

module.exports = validateVenuePhoto;
