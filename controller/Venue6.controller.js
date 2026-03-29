const { Venue,Seat,Region,District } = require("../models");


exports.createVenue = async (req, res) => {
  try {
    const venue = await Venue.create(req.body);
    res.status(201).send(venue);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getVenues = async (req, res) => {
  try {
    const venues = await Venue.findAll();
    res.status(200).send(venues);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.getVenueById = async (req, res) => {
  try {
    const venue = await Venue.findByPk(req.params.id, {
      include: [
       
        { model: Seat, as: "seats" },
        { model: Region, as: "region" },
        { model: District, as: "district" }
      ]
    });
    
    if (!venue) return res.status(404).send({ message: "Joy topilmadi" });
    res.status(200).send(venue);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateVenue = async (req, res) => {
  try {
    const [updated] = await Venue.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedVenue = await Venue.findByPk(req.params.id);
      return res.status(200).send(updatedVenue);
    }
    res.status(404).send({ message: "Joy topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteVenue = async (req, res) => {
  try {
    const deleted = await Venue.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Joy o'chirildi" });
    }
    res.status(404).send({ message: "Joy topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};