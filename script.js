let totalEncuestados = 0;
let conteoPositiva = 0;
let conteoNeutra = 0;
let conteoNegativa = 0;
let conteoNoOpina = 0;
let cuposRestantes = 0;
let cantidadConfigurada = 0;

function cancelarYReiniciar() {
    cuposRestantes = 0;
    registrar();
}

function registrar() {
    if (cuposRestantes === 0) {
        let entradaCantidad = prompt("Cantidad de encuestados a registrar:", "1");
        
        if (entradaCantidad === null) return;

        let nuevaCantidad = parseInt(entradaCantidad, 10);

        if (isNaN(nuevaCantidad) || nuevaCantidad <= 0) {
            alert("Error: Ingrese un número mayor a 0");
            return;
        }
        
        cuposRestantes = nuevaCantidad;
        cantidadConfigurada = nuevaCantidad;
    }

    let entradaOpinion = prompt(`Personas restantes: ${cuposRestantes}.\nIngrese opinión (1-4):\n1 = Positiva\n2 = Neutra\n3 = Negativa\n4 = No opina`, "1");
    
    if (entradaOpinion === null) return;

    let opinionActual = parseInt(entradaOpinion, 10);
    
    if (isNaN(opinionActual) || opinionActual < 1 || opinionActual > 4) {
        alert("Opción inválida");
    } else {
        totalEncuestados++;
        cuposRestantes--;

        if (opinionActual === 1) {
            conteoPositiva++;
        } else if (opinionActual === 2) {
            conteoNeutra++;
        } else if (opinionActual === 3) {
            conteoNegativa++;
        } else if (opinionActual === 4) {
            conteoNoOpina++;
        }

        let pctPositiva = ((conteoPositiva / totalEncuestados) * 100).toFixed(1);
        let pctNeutra = ((conteoNeutra / totalEncuestados) * 100).toFixed(1);
        let pctNegativa = ((conteoNegativa / totalEncuestados) * 100).toFixed(1);
        let pctNoOpina = ((conteoNoOpina / totalEncuestados) * 100).toFixed(1);

        let mensajeEscala = "";
        if (cantidadConfigurada > 100) {
            mensajeEscala = "Encuesta a gran escala";
        } else {
            mensajeEscala = "Escala Normal";
        }

        let conclusion = "";
        if (conteoNoOpina > conteoPositiva && conteoNoOpina > conteoNeutra && conteoNoOpina > conteoNegativa) {
            conclusion = "Falta de información";
        } else if (conteoPositiva > conteoNegativa && conteoPositiva > conteoNeutra) {
            conclusion = "Optimista";
        } else if (conteoNegativa > conteoPositiva && conteoNegativa > conteoNeutra) {
            conclusion = "Pesimista";
        } else if (conteoNeutra > conteoPositiva && conteoNeutra > conteoNegativa) {
            conclusion = "Mixta";
        } else {
            conclusion = "Empate";
        }

        let resultadoHTML = `
            <h2>REPORTE DE OPINIÓN</h2>
            <p><strong>Total encuestados:</strong> ${totalEncuestados}</p>
            <p><strong>Pendientes de la tanda:</strong> <strong>${cuposRestantes}</strong></p>
            <p><strong>Escala:</strong> ${mensajeEscala}</p>
            <hr>
            <h3>Resultados de la Encuesta:</h3>
            <p><strong>1. Positiva:</strong> ${conteoPositiva} (${pctPositiva}%)</p>
            <p><strong>2. Neutra:</strong> ${conteoNeutra} (${pctNeutra}%)</p>
            <p><strong>3. Negativa:</strong> ${conteoNegativa} (${pctNegativa}%)</p>
            <p><strong>4. No opina:</strong> ${conteoNoOpina} (${pctNoOpina}%)</p>
            <hr>
            <h3>Conclusiones:</h3>
            <p><strong>Resultado Mayoritario:</strong> <strong>${conclusion}</strong></p>
            <br>
            <button onclick="registrar()">${cuposRestantes > 0 ? 'Registrar siguiente' : 'Nueva tanda'}</button>
            <button onclick="cancelarYReiniciar()">Cancelar y nueva cantidad</button>
        `;

        document.getElementById("resultado").innerHTML = resultadoHTML;
    }
}

registrar();