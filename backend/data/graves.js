// backend/data/graves.js
module.exports = {
  graves: [
    { graveId: 1, name: "Marko Marković", cemetery: "Novo Groblje", location: { latitude: 45.274239, longitude: 19.792099 } },
    { graveId: 2, name: "Petar Petrović", cemetery: "Novo Groblje", location: { latitude: 45.274240, longitude: 19.800000 } },
    { graveId: 1, name: "Jovana Jovanović", cemetery: "Aleksandrovo", location: { latitude: 46.066595, longitude: 19.682150 } },
    { graveId: 2, name: "Milan Milanković", cemetery: "Aleksandrovo", location: { latitude: 46.066596, longitude: 19.682151 } }
  ],
  cemeteries: {
    "Novo Groblje": { latitude: 45.274238, longitude: 19.792098 },
    "Aleksandrovo": { latitude: 46.066594, longitude: 19.682149 }
  }
};

// novo groblje koordinate 45.274238, 19.792098
// aleksandrovo groblje koordinate 46.066594, 19.682149