function crearDiv(...clases) {
    const div = crearElemento('div');
    clases.forEach(clase => div.classList.add(clase));
    return div;
}

function crearImagen(src, alt, width, height) {
    const imagen = crearElementoImagen(src, alt);
    
    if (width)  imagen.setAttribute('width', width);
    if (height) imagen.setAttribute('height', height);
    
    return imagen;
}

function agregarHijos(padre, ...hijos) {
    hijos.forEach(hijo => padre.appendChild(hijo));
    return padre;
}

function crearEnlace(href, texto) {
    const enlace = crearElementoTexto('a', texto);
    enlace.href = href;
    return enlace;
}

function crearCeldaConHijo(width, hijo) {
    const celda = crearElemento('td');
    
    if (width) celda.setAttribute('width', width);
    celda.appendChild(hijo);
    
    return celda;
}