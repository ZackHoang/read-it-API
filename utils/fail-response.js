function failResponse(data) {
  return {
    status: 'fail',
    data: data,
  };
}

module.exports = failResponse;
