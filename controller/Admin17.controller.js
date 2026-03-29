const { Admin } = require('../models'); 
const { Op } = require('sequelize');

exports.createAdmin = async (req, res) => {
  try {
    const admin = await Admin.create(req.body);
    res.status(201).send(admin);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
};


exports.getAdmins = async (req, res) => {
  try {
   
    const admins = await Admin.findAll({     
      order: [['createdAt', 'DESC']]
    });

   
    res.status(200).send(admins);
  } catch (error) {
   
    res.status(500).send({ 
      success: false, 
      message: "Adminlarni olishda xatolik yuz berdi: " + error.message 
    });
  }
};


exports.getAdminById = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send({ message: "Admin topilmadi" });
    res.send(admin);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send({ message: "Admin topilmadi" });

    await admin.update(req.body);
    res.send(admin);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
};


exports.deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send({ message: "Admin topilmadi" });

    await admin.destroy();
    res.send({ message: "Admin o'chirildi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};