const Service = require('../models/Service');
const Doctor = require('../models/Doctor');

const getServices = async (req, res, next) => {
  try {
    const { category } = req.query;
    let query = { isActive: true };

    if (category && category !== 'All') {
      query.category = category;
    }

    const services = await Service.find(query).sort({ isPopular: -1, price: 1 });

    res.status(200).json({
      success: true,
      count: services.length,
      services
    });
  } catch (error) {
    next(error);
  }
};

const getServiceBySlug = async (req, res, next) => {
  try {
    const service = await Service.findOne({ slug: req.params.slug, isActive: true });
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service package not found'
      });
    }

    // Find doctors associated with this service category/specialty
    const relatedDoctors = await Doctor.find({
      $or: [
        { specialty: new RegExp(service.category, 'i') },
        { specialty: new RegExp(service.name, 'i') }
      ],
      isActive: true
    }).limit(3);

    res.status(200).json({
      success: true,
      service,
      relatedDoctors
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getServices, getServiceBySlug };
