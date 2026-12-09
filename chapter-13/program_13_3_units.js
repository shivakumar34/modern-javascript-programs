// units.js: a CommonJS module
const KM_PER_MILE = 1.609344;
function milesToKm(m) { return m * KM_PER_MILE; }
function kmToMiles(k) { return k / KM_PER_MILE; }
module.exports = { milesToKm, kmToMiles };
