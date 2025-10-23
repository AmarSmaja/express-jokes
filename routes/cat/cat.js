var express = require('express');
var router = express.Router();

const catFacts = require('cat-facts');
let randomFact = catFacts.random();
let allFacts = catFacts.all;

router.get('/', function(req, res, next) {
  res.render('cat', {
    fact: JSON.stringify(catFacts.random())
  });
  next();
});

router.get('/:broj', (req, res, next) => {
  let broj = Number(req.params.broj);

  if(broj > 50 || broj < 0) {
    res.redirect("/")
  }

  lista = [];

  for(let i = 0; i < broj; i++) {
    lista.push(catFacts.random());
  }
  
  res.render("cat-list", {
    listaObjekata: JSON.stringify(lista)
  })
})

module.exports = router;