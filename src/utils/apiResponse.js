exports.success = (res, data, pagination = null) => {
  res.json({
    success: true,
    data,
    pagination,
    errors: null
  });
};

exports.error = (res, message, status = 400) => {
  res.status(status).json({
    success: false,
    data: null,
    errors: [{ message }]
  });
};
