const express = require('express');
const router = express.Router();

const configs = require('../util/config')
const redis = require('../redis')
const { getAsync } = require('../redis/index')
let visits = 0

/* GET index data. */
router.get('/', async (req, res) => {
  visits++

  res.send({
    ...configs,
    visits
  });
});


/* GET redis stats */

router.get('/statistics', async (req, res, next) => {
  try {
    const value = await getAsync('added_todos')
    res.json({ added_todos: Number(value) || 0 })
  } catch (err) { next(err) }
})

module.exports = router;
