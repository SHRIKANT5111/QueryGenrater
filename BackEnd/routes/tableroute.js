const express = require('express');
const {
  getdata,
   getdata1,
  getdata2,
  getdata3,
  getdata4,
  runSQL
} = require('../controllers/tablecontroler');

// Define individual routers
const routerCompounds = express.Router();
const routerBioactivity = express.Router();
const routerInVitro = express.Router();
const routerInVivo = express.Router();
const routerPhysChem = express.Router();
const routerSQL = express.Router();

// Assign route handlers
routerCompounds.get('/getall/compounds', getdata);
 routerBioactivity.get('/getall/bioactivity', getdata1);
routerInVitro.get('/getall/in_vitro_bioactivity', getdata2);
routerInVivo.get('/getall/in_vivo_bioactivity', getdata3);
routerPhysChem.get('/getall/phys_chem_data', getdata4);
// POST route to execute only SQL queries
routerSQL.post('/run-sql', runSQL);

// Export all routers in an object
module.exports = {
  routerCompounds,
   routerBioactivity,
  routerInVitro,
  routerInVivo,
  routerPhysChem,
  routerSQL
};
