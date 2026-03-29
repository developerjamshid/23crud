const { VenuePhoto } = require("../models");

exports.createVenuePhoto = async (req, res) => {
  try {
    const photo = await VenuePhoto.create(req.body);
    res.status(201).send(photo);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getAllPhotos = async (req, res) => {
  try {
    const photos = await VenuePhoto.findAll();
    res.status(200).send(photos);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updatePhoto = async (req, res) => {
    try {
      const [updated] = await VenuePhoto.update(req.body, {
        where: { id: req.params.id }
      });
  
      if (updated) {
        const updatedPhoto = await VenuePhoto.findByPk(req.params.id);
        return res.status(200).send(updatedPhoto);
      }
      
      res.status(404).send({ message: "Rasm topilmadi" });
    } catch (error) {
      res.status(500).send({ message: error.message });
    }
  };

exports.getPhotosByVenueId = async (req, res) => {
  try {
    const photos = await VenuePhoto.findAll();
    res.status(200).send(photos);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deletePhoto = async (req, res) => {
  try {
    const deleted = await VenuePhoto.destroy({ where: { id: req.params.id } });
    if (deleted) return res.status(200).send({ message: "Rasm o'chirildi" });
    res.status(404).send({ message: "Rasm topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};