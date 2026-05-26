var express = require("express");
var router = express.Router();

router.get("/", function (req, res) {
    res.render("pages/index",
        { retorno: null, valores: { salario: "" } });
});

router.post("/salario", function (req, res) {

    let salario = parseFloat(req.body.salario); 

    let aumento = 0;

    let novoSalario = 0;

    let percentualRetorno = "";

    
    if (salario <= 1400){
        percentualRetorno = ("15");

    } else if (salario <= 4500){
        percentualRetorno = ("10");

    } else if (salario <= 10000){
        percentualRetorno = ("7.5");

    } else {
        percentualRetorno = ("5");

    }

    aumento = salario * percentualRetorno / 100;
    novoSalario = salario + aumento;


    res.render("pages/index", {
        retorno: {
            salario: salario,
            percentual: percentualRetorno,
            aumento: aumento,
            novoSalario: novoSalario,
        },
        valores: {salario: salario}
    });

});



module.exports = router;

//    let numero = parseInt(req.body.salario);