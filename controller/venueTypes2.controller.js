    const {  VenueTypes, Types, Venue} = require("../models");
    const { validateVenue_Types } = require("../validation/venueTypes2Validation");

    // createVenueTypes

    exports.createVenueTypes = async (req, res) => {
    try {
        const { error } = validateVenue_Types(req.body);
        if (error) {
        return res.status(400).json({
            success: false,
            message: "Validation xatosi",
            errors: error.details.map((err) => err.message),
        });
        }
        const venue_type = await VenueTypes.create(req.body);
        res.status(201).json({
        success: true,
        message: "Venue type muvaffaqiyatli yaratildi",
        data: venue_type,
        });
    } catch (err) {
        console.error("Server xatosi:", err);
        if (err.name === "SequelizeUniqueConstraintError") {
        return res.status(400).json({
            success: false,
            message: "Bu venue type allaqachon mavjud",
        });
        }
        if (err.name === "SequelizeValidationError") {
        return res.status(400).json({
            success: false,
            message: "Malumotlar validatsiyadan otmadi",
            errors: err.errors.map((e) => e.message),
        });
        }
        res.status(500).json({
        success: false,
        message: "Server xatosi",
        error: err.message,
        });
    }
    };

    // getVenueTypes

    exports.getVenueTypes = async (req, res) => {
    try {
        const venue_types = await VenueTypes.findAll({});
        res.status(200).json(venue_types);
    } catch (error) {
        res.status(500).json({ message: `Server error: ${error.message}` });
    }
    };

    // getVenueTypeById

    exports.getVenueTypeById = async (req, res) => {
    try {
        const venue_type = await VenueTypes.findByPk(req.params.id, {
        include: [
            {
            model: Types,
            as: "type",
            },
            {
            model: Venue,
            as: "venue",
            },
        ],
        });
        res.status(200).json(venue_type);
    } catch (error) {
        res.status(500).json({ message: `Server error: ${error.message}` });
    }
    };

    // updateVenueType

    exports.updateVenueType = async (req, res) => {
    try {
        const venue_type = await VenueTypes.findByPk(req.params.id);
        if (!venue_type)
        return res.status(404).json({ message: `Venue type not found` });

        const { error } = validateVenue_Types(req.body);
        if (error) {
        return res.status(400).json({
            success: false,
            message: "Validatsiya xatosi",
            errors: error.details.map((err) => err.message),
        });
        }
        await venue_type.update(req.body);
        res.status(200).json({ data: venue_type, message: `Updated successfully` });
    } catch (error) {
        res.status(500).json({ message: `Server error: ${error.message}` });
    }
    };

    //  deleteVenueType

    exports.deleteVenueType = async (req, res) => {
    try {
        const venue_type = await VenueTypes.findByPk(req.params.id);
        if (!venue_type)
        return res.status(404).json({ message: `Venue type not found` });

        await venue_type.destroy();
        res
        .status(200)
        .json({ data: venue_type, message: `Venue type deleted successfully` });
    } catch (error) {
        res.status(500).json({ message: `Server error: ${error.message}` });
    }
    };
