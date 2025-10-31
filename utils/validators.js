function isEmail(str) {
  return typeof str === 'string' && /\S+@\S+\.\S+/.test(str);
}
function isNonEmptyString(x) {
  return typeof x === 'string' && x.trim().length > 0;
}
module.exports = { isEmail, isNonEmptyString };
