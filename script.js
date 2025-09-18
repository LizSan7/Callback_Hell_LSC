document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();
    const valor = parseInt(document.getElementById("valor").value);
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    if (isNaN(valor) || valor > 25 || valor < 1) {
        resultado.innerHTML = "<p>Por favor ingresa un número válido (1 a 25).</p>";
        return;
    }

    const col1 = document.createElement("div");
    col1.className = "col-md-6";
    const col2 = document.createElement("div");
    col2.className = "col-md-6";
    resultado.appendChild(col1);
    resultado.appendChild(col2);

    function multiplicar(n, callback) {
        const li = document.createElement("p");
        li.textContent = `${valor} x ${n} = ${valor * n}`;
        if (n <= 5) {
            col1.appendChild(li);
        } else {
            col2.appendChild(li);
        }
        if (callback) callback();
    }

    multiplicar(1, function() {
        multiplicar(2, function() {
            multiplicar(3, function() {
                multiplicar(4, function() {
                    multiplicar(5, function() {
                        multiplicar(6, function() {
                            multiplicar(7, function() {
                                multiplicar(8, function() {
                                    multiplicar(9, function() {
                                        multiplicar(10, function() {
                                            const fin = document.createElement("p");
                                            fin.textContent = "¡Tabla generada con éxito!";
                                            col1.appendChild(fin);
                                        });
                                    });
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});
