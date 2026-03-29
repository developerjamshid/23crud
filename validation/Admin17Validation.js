const Joi = require('joi');

const validateAdmin = (admin) => {
  const schema = Joi.object({
   
    
    id: Joi.number().integer(),
    
    name: Joi.string().min(2).max(50).required(),
    
    login: Joi.string().alphanum().min(3).max(30).required(),
    
    hashed_password: Joi.string().min(6).required(),
    
   
    is_active: Joi.string(),
    
    is_creator: Joi.string(),
    
    hashed_refresh_token: Joi.string(),
  });

  return schema.validate(admin);
};

module.exports = validateAdmin;