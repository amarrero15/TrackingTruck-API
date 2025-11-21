const express= require('express');
const morgan = require('morgan');
const cors = require('cors');
const bodyParser=require('body-parser');
const db = require('../models');
const config = require ('../config/config');
//const sequelize = require('../database/connection2');


/** Application Routes */
const drivers = require('../routes/categories.routes');

const app = express();
//const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
let port = process.env.PORT || 3000;
app.set('port', config.port);

//middlewares
app.use(express.json());
app.use(morgan('dev'));
app.use(express.urlencoded({extended:false}));
app.use(drivers);


/*SEQUELIZE STARTS*/

db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });


app.get('/', (req, res)=>{
    res.send('WELCOME API');

});
 module.exports=app;