const Joi = require("joi");

const validateTicket = (ticket) => {
  const schema = Joi.object({
    id: Joi.number().integer(),

    Event_id: Joi.number()
      .integer()
      .required(),

    Seat_id: Joi.number()
      .integer()
      .required(),

    price: Joi.string()
      .max(50)
      .allow(null, ''),

    service_fee: Joi.string()
      .max(50)
      .allow(null, ''),

    

    ticket_type: Joi.string()
      .max(50)
      .allow(null, '')
  });

  return schema.validate(ticket);
};

module.exports = validateTicket;
