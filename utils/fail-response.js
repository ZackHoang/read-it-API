class FailResponse {
  constructor(data) {
    this.status = 'fail';
    this.data = data;
  }
}

module.exports = FailResponse;
