
const errorHandler = (err, req, res, next) => {
  console.error(err.message);

  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid request data",
    });
  }

  res.status(500).json({
    message: "Internal server error",
  });
};

module.exports = errorHandler;
