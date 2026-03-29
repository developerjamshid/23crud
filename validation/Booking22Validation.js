const Joi = require('joi');
const { TicketStatus } = require('../models');

const validateBooking = (booking) => {
  const schema = Joi.object({
  
    id: Joi.number().integer(),
    cart_id: Joi.number().integer().required(),
    payment_method_id: Joi.number().integer().required(),
    delivery_method_id: Joi.number().integer().required(),
    discount_coupon_id: Joi.number().integer().allow(null),
    TicketStatus_id: Joi.number().integer().required(),

   
    createdAt: Joi.string().isoDate().messages({}),
    fineshed: Joi.string().isoDate().allow(null, '') 
  });

  return schema.validate(booking); 
};

module.exports = validateBooking;