let express = require('express');
let router = express.Router();

/* GET home (splash) page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Home' });
});
router.get('/home', function(req, res, next) {
  res.render('index', { title: 'Home' });
});

module.exports = router;