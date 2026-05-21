
function crearElementoTexto(tipo, texto) {
    var nodo = document.createElement(tipo);
    var textoNodo = document.createTextNode(texto);
    nodo.appendChild(textoNodo);
    return nodo;
}
function crearCelda(texto, colspan, rowspan) {
    var td = crearElementoTexto('td', texto);
    if (colspan && colspan > 1) td.setAttribute('colspan', colspan);
    if (rowspan && rowspan > 1) td.setAttribute('rowspan', rowspan);
    return td;
}
function adicionarElementoABody(nodo) {
    document.body.appendChild(nodo);
}

function crearElementoImagen(url, alt) {
    var nodo = crearElemento("img");
    nodo.src = url;
    nodo.alt = alt;
    return nodo;
}


function crearEncabezado(texto, colspan, rowspan) {
    var td = crearElementoTexto('th', texto);
    if (colspan && colspan > 1) td.setAttribute('colspan', colspan);
    if (rowspan && rowspan > 1) td.setAttribute('rowspan', rowspan);
    return td;
}

function crearFila(...celdas) {
    var tr = crearElemento('tr');
    celdas.forEach(function (celda) {
        tr.appendChild(celda);
    });
    return tr;
}

function crearElemento(tipo) {
    var nodo = document.createElement(tipo);
    return nodo;
}
