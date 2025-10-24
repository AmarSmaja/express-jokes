var express = require('express');
var router = express.Router();

const chuck = require('chuck-norris-jokes');

router.get('/', async function(req, res, next) {
  res.render('chuck', {
    fact: await chuck.hitme()
  });
});

router.get('/:count', async function(req, res) {
  let count = Number(req.params.count)

  if(count > 50 || count < 0) {
    return res.redirect("/")
  }

  lista = []

  for(let i = 0; i < count; i++) {
    lista.push(await chuck.hitme())
  }

  res.render("chuck-list", {
    listaObjekata: JSON.stringify(lista)
  })
})

module.exports = router;