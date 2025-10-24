var express = require('express');
var router = express.Router();

const dogFacts = require('dog-facts');

router.get('/', function(req, res, next) {
  res.render("dog", {
    fact: dogFacts.random()
  })
});

router.get('/:count', (req, res) => {
  let count = Number(req.params.count)

  if(count > 50 || count < 0) {
    return res.redirect("/")
  }
  
  lista = []

  for(let i = 0; i < count; i++) {
    lista.push(dogFacts.random())
  }

  res.render("dog-list", {
    listaObjekata: JSON.stringify(lista)
  })
})

module.exports = router;
