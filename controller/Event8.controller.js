const { Event,HumanC7,Venue,Lang } = require("../models");
exports.createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).send(event);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.findAll();
    res.status(200).send(events);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      include: [
        { model: HumanC7, as: "humanCategory" },
        { model: Venue, as: "venue" },
        { model: Lang, as: "lang" }
      ]
    });
        if (!event) return res.status(404).send({ message: "Tadbir topilmadi" });
    res.status(200).send(event);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.updateEvent = async (req, res) => {
  try {
    const [updated] = await Event.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedEvent = await Event.findByPk(req.params.id);
      return res.status(200).send(updatedEvent);
    }
    res.status(404).send({ message: "Tadbir topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


exports.deleteEvent = async (req, res) => {
  try {
    const deleted = await Event.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(200).send({ message: "Tadbir o'chirildi" });
    }
    res.status(404).send({ message: "Tadbir topilmadi" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};