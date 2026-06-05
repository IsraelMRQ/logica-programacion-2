const contenidoEstructural = `
    <h5>Práctica:<br>Conversión de Temperaturas</h5>
    

    <section>
        <h3>Resultados del Programa</h3>
        <div id="resultados">Esperando datos de entrada...</div>
    </section>

    <section>
        <h3>Algoritmo</h3>
        <ol>
            <li>Solicitar al usuario la temperatura en grados Celsius mediante un cuadro de diálogo (prompt).</li>
            <li>Validar si el usuario canceló la operación. Si es así, terminar el programa informando en el DOM.</li>
            <li>Validar que el dato ingresado no esté vacío y que corresponda a un número válido.</li>
            <li>Si el dato no es válido, mostrar una alerta de error y volver al paso 1 (repetir hasta que sea válido).</li>
            <li>Convertir el valor válido de Celsius a Fahrenheit usando la fórmula matemática correspondiente.</li>
            <li>Convertir el valor válido de Celsius a Kelvin usando la fórmula matemática correspondiente.</li>
            <li>Redondear ambos resultados a un máximo de 2 decimales.</li>
            <li>Imprimir los resultados finales (Celsius, Kelvin y Fahrenheit) directamente en la pantalla (DOM).</li>
        </ol>
    </section>

    <section>
        <h2>Pseudocódigo</h2>
        <pre>
Inicio
    Mientras esValido sea Falso Hacer
        Leer valorTexto <- prompt("Ingresa la temperatura en grados Celsius:")
        
        Si valorTexto es Nulo Entonces
            Escribir "Operación cancelada." en DOM
            Terminar Programa
        FinSi

        Si valorTexto no está vacío Y esNúmero(valorTexto) Entonces
            celsius <- ConvertirANumero(valorTexto)
            esValido <- Verdadero
        Sino
            Mostrar Alerta("Error: debes ingresar un número válido.")
        FinSi
    FinMientras

    fahrenheit <- (celsius * FAHRENHEIT_FACTOR) + FAHRENHEIT_OFFSET
    kelvin <- celsius + KELVIN_OFFSET

    fahrenheit <- Redondear(fahrenheit, 2)
    kelvin <- Redondear(kelvin, 2)

    Escribir "Grados Celsius: " + celsius en DOM
    Escribir "Grados Kelvin: " + kelvin en DOM
    Escribir "Grados Fahrenheit: " + fahrenheit en DOM
Fin
        </pre>
    </section>
`;

document.body.innerHTML += contenidoEstructural;

const KELVIN_OFFSET = 273.15;
const FAHRENHEIT_FACTOR = 9 / 5;
const FAHRENHEIT_OFFSET = 32;

function celsiusAFahrenheit(celsius) {
    return (celsius * FAHRENHEIT_FACTOR) + FAHRENHEIT_OFFSET;
}

function celsiusAKelvin(celsius) {
    return celsius + KELVIN_OFFSET;
}

function redondear2Decimales(numero) {
    return parseFloat(numero.toFixed(2));
}

function convertirTemperatura() {
    let esValido = false;
    let celsius;

    while (!esValido) {
        let valorTexto = prompt("Ingresa la temperatura en grados Celsius:");

        if (valorTexto === null) {
            document.getElementById("resultados").innerHTML = "<p>Operación cancelada.</p>";
            return;
        }

        let valorLimpio = valorTexto.trim();

        if (valorLimpio !== "" && !isNaN(Number(valorLimpio))) {
            celsius = Number(valorLimpio);
            esValido = true;
        } else {
            alert("Error: debes ingresar un número válido. Inténtalo de nuevo.");
        }
    }

    const fahrenheit = redondear2Decimales(celsiusAFahrenheit(celsius));
    const kelvin = redondear2Decimales(celsiusAKelvin(celsius));

    const contenedor = document.getElementById("resultados");
    contenedor.innerHTML = `
        <p>Grados Celsius: ${celsius}</p>
        <p>Grados Kelvin: ${kelvin}</p>
        <p>Grados Fahrenheit: ${fahrenheit}</p>
    `;
}

setTimeout(convertirTemperatura, 100);
