function crearEncabezado(contenidoTexto) {
    var encabezado = crearElementoTexto('th', contenidoTexto);
    return encabezado;
}

function crearCelda(nombreClase) {
    var celda = crearElemento('td');
    if (nombreClase) celda.className = nombreClase;
    return celda;
}

function crearFila(...elementosNodo) {
    var fila = crearElemento('tr');
    elementosNodo.forEach(function(elemento) {
        fila.appendChild(elemento);
    });
    return fila;
}

function crearLista(tipoLista, elementosTexto) {
    var listaHTML = crearElemento(tipoLista);

    elementosTexto.forEach(function(textoItem) {
        var itemLista = crearElementoTexto('li', textoItem);
        listaHTML.appendChild(itemLista);
    });

    return listaHTML;
}

function crearDefinicion(nombreEtiqueta, contenidoValor) {
    var termino = crearElementoTexto('dt', nombreEtiqueta);
    var descripcion = crearElementoTexto('dd', contenidoValor);

    var contenedorDefinicion = crearElemento('span');

    contenedorDefinicion.appendChild(termino);
    contenedorDefinicion.appendChild(descripcion);

    return contenedorDefinicion;
}

function crearEnlace(urlDestino, textoEnlace) {
    var enlace = crearElementoTexto('a', textoEnlace);
    enlace.href = urlDestino;
    return enlace;
}

function agregarHijos(elementoPadre, ...elementosHijo) {
    elementosHijo.forEach(function(hijo) {
        elementoPadre.appendChild(hijo);
    });

    return elementoPadre;
}