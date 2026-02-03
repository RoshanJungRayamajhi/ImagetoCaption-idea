const app = require('express');
const router = app.Router();

router.get('/', (req, res) => {
  res.send('Welcome to the Home Page!');
});

module.exports = router;