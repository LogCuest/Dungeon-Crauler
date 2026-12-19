"use strict";

/**
 * @brief Genera dados poliedricos con animacion de lanzamiento y calcula el resultado.
 * @author Anton Natarov aka Teal (autor original)
 * @author Sarah Rosanna Busch (refactorizacion; ver registro de cambios)
 * @date 10 Aug 2023
 * @version 1.1
 * @dependencies teal.js, cannon.js, three.js
 */

/**
 * REGISTRO DE CAMBIOS
 * - Se ajusto la escala para que los dados se vean bien en moviles.
 * - Se elimino el selector de dados para separar la interfaz del lanzador.
 * - Se reorganizo el archivo: declaraciones al inicio y luego funciones publicas y privadas.
 * - Se elimino la opcion de aleatoriedad verdadera por sus dependencias y complejidad adicionales.
 * - Se eliminaron los eventos del raton para separar la interfaz del lanzador.
 * - Se refactorizo al patron de modulo y se redujeron las propiedades y metodos publicos.
 * - Se sustituyo la consulta de notacion por la asignacion directa de los dados que se lanzaran.
 * - Se anadio un efecto de sonido.
 * - Se anadieron los resultados a la notacion devuelta por la funcion despuesDeLanzar.
 * - Se anadio la opcion 'd9' (para completar correctamente el d100).
 */

const DICE = (function() {
    var api = {};

    var configuracion = { //TODO: permitir configurar estos valores al inicializar
        frecuenciaCuadros: 1 / 60,
        escala: 100, // tamano del dado
        
        opcionesMaterial: {
            specular: 0x172022,
            color: 0xf0f0f0,
            shininess: 40,
            shading: THREE.FlatShading,
        },
        colorEtiqueta: '#1b211b',
        colorDado: '#d3a95f',
        colorLuzAmbiente: 0xf0f0f0,
        colorFoco: 0xefefef,
        colorMesa: '#101010', //fondo del lienzo
        opacidadMesa: 0.18,
        usarSombras: true,
        usarPasoAdaptativo: true //TODO: desactivarlo mejora mucho el rendimiento, pero los lanzamientos se ven menos naturales...

    }

    const CONSTANTES = {
        tiposConocidos: ['d4', 'd6', 'd8', 'd9', 'd10', 'd12', 'd20', 'd100'],
        rangoCarasDado: { 'd4': [1, 4], 'd6': [1, 6], 'd8': [1, 8], 'd9': [0, 9], 'd10': [0, 9], 
            'd12': [1, 12], 'd20': [1, 20], 'd100': [0, 9] },
        masaDados: { 'd4': 300, 'd6': 300, 'd8': 340, 'd9': 350, 'd10': 350, 'd12': 350, 'd20': 400, 'd100': 350 },
        inerciaDados: { 'd4': 5, 'd6': 13, 'd8': 10, 'd9': 9, 'd10': 9, 'd12': 8, 'd20': 6, 'd100': 9 },
        
        etiquetasEstandarCarasD20: [' ', '0', '1', '2', '3', '4', '5', '6', '7', '8',
                '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'],
        etiquetasEstandarCarasD100: [' ', '00', '10', '20', '30', '40', '50',
                '60', '70', '80', '90'],
                
        etiquetasD4: [
            [[], [0, 0, 0], [2, 4, 3], [1, 3, 4], [2, 1, 4], [1, 2, 3]],
            [[], [0, 0, 0], [2, 3, 4], [3, 1, 4], [2, 4, 1], [3, 2, 1]],
            [[], [0, 0, 0], [4, 3, 2], [3, 4, 1], [4, 2, 1], [3, 1, 2]],
            [[], [0, 0, 0], [4, 2, 3], [1, 4, 3], [4, 1, 2], [1, 3, 2]]
        ]
    }

    // OBJETO CAJA DE DADOS

    // @brief Constructor; crea una instancia para inicializar el lienzo
    // @param contenedor Elemento del lienzo; este ocupara todo el espacio disponible.
    api.dice_box = function(contenedor) {
        this.dices = [];
        this.scene = new THREE.Scene();
        this.world = new CANNON.World();
        this.diceToRoll = ''; // notacion indicada por quien usa la aplicacion
        this.container = contenedor;

        this.renderer = window.WebGLRenderingContext
            ? new THREE.WebGLRenderer({ antialias: true, alpha: true })
            : new THREE.CanvasRenderer({ antialias: true, alpha: true });
        contenedor.appendChild(this.renderer.domElement);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowMap;
        this.renderer.setClearColor(0xffffff, 0); // color y transparencia

        this.reinit(contenedor);
        $t.bind(contenedor, 'resize', function() {
            //TODO: esto no funciona :(
            this.reinit(elem.canvas);
        });

        this.world.gravity.set(0, 0, -9.8 * 800);
        this.world.broadphase = new CANNON.NaiveBroadphase();
        this.world.solver.iterations = 16;

        var luzAmbiente = new THREE.AmbientLight(configuracion.colorLuzAmbiente);
        this.scene.add(luzAmbiente);

        this.dice_body_material = new CANNON.Material();
        var materialCuerpoMesa = new CANNON.Material();
        var materialCuerpoBarrera = new CANNON.Material();
        this.world.addContactMaterial(new CANNON.ContactMaterial(
                    materialCuerpoMesa, this.dice_body_material, 0.01, 0.5));
        this.world.addContactMaterial(new CANNON.ContactMaterial(
                    materialCuerpoBarrera, this.dice_body_material, 0, 1.0));
        this.world.addContactMaterial(new CANNON.ContactMaterial(
                    this.dice_body_material, this.dice_body_material, 0, 0.5));

        this.world.add(new CANNON.RigidBody(0, new CANNON.Plane(), materialCuerpoMesa));
        var barrera;
        barrera = new CANNON.RigidBody(0, new CANNON.Plane(), materialCuerpoBarrera);
        barrera.quaternion.setFromAxisAngle(new CANNON.Vec3(1, 0, 0), Math.PI / 2);
        barrera.position.set(0, this.h * 0.93, 0);
        this.world.add(barrera);

        barrera = new CANNON.RigidBody(0, new CANNON.Plane(), materialCuerpoBarrera);
        barrera.quaternion.setFromAxisAngle(new CANNON.Vec3(1, 0, 0), -Math.PI / 2);
        barrera.position.set(0, -this.h * 0.93, 0);
        this.world.add(barrera);

        barrera = new CANNON.RigidBody(0, new CANNON.Plane(), materialCuerpoBarrera);
        barrera.quaternion.setFromAxisAngle(new CANNON.Vec3(0, 1, 0), -Math.PI / 2);
        barrera.position.set(this.w * 0.93, 0, 0);
        this.world.add(barrera);

        barrera = new CANNON.RigidBody(0, new CANNON.Plane(), materialCuerpoBarrera);
        barrera.quaternion.setFromAxisAngle(new CANNON.Vec3(0, 1, 0), Math.PI / 2);
        barrera.position.set(-this.w * 0.93, 0, 0);
        this.world.add(barrera);

        this.last_time = 0;
        this.running = false;

        this.renderer.render(this.scene, this.camera);
    }

    // Se llama al inicializar y al cambiar el tamano de la ventana.
    api.dice_box.prototype.reinit = function(contenedor) {
        this.cw = contenedor.clientWidth / 2;
        this.ch = contenedor.clientHeight / 2;
        this.w = this.cw;
        this.h = this.ch;
        this.aspect = Math.min(this.cw / this.w, this.ch / this.h);
        configuracion.escala = Math.sqrt(this.w * this.w + this.h * this.h) / 8;
        //console.log('escala = ' + configuracion.escala);

        this.renderer.setSize(this.cw * 2, this.ch * 2);

        this.wh = this.ch / this.aspect / Math.tan(10 * Math.PI / 180);
        if (this.camera) this.scene.remove(this.camera);
        this.camera = new THREE.PerspectiveCamera(20, this.cw / this.ch, 1, this.wh * 1.3);
        this.camera.position.z = this.wh;

        var dimensionMayor = Math.max(this.w, this.h);
        if (this.light) this.scene.remove(this.light);
        this.light = new THREE.SpotLight(configuracion.colorFoco, 2.0);
        this.light.position.set(-dimensionMayor / 2, dimensionMayor / 2, dimensionMayor * 2);
        this.light.target.position.set(0, 0, 0);
        this.light.distance = dimensionMayor * 5;
        this.light.castShadow = true;
        this.light.shadowCameraNear = dimensionMayor / 10;
        this.light.shadowCameraFar = dimensionMayor * 5;
        this.light.shadowCameraFov = 50;
        this.light.shadowBias = 0.001;
        this.light.shadowDarkness = 1.1;
        this.light.shadowMapWidth = 1024;
        this.light.shadowMapHeight = 1024;
        this.scene.add(this.light);

        if (this.desk) this.scene.remove(this.desk);
        this.desk = new THREE.Mesh(new THREE.PlaneGeometry(this.w * 2, this.h * 2, 1, 1), 
                new THREE.MeshPhongMaterial({ color: configuracion.colorMesa, opacity: configuracion.opacidadMesa, transparent: true }));
        this.desk.receiveShadow = configuracion.usarSombras;
        this.scene.add(this.desk); 

        this.renderer.render(this.scene, this.camera);
    }

    // @param notacionDados (texto), por ejemplo: "1d100+1d10+1d4+1d6+1d8+1d12+1d20"
    api.dice_box.prototype.setDice = function(notacionDados) {
        this.diceToRoll = notacionDados;
    }

    // Llama a este metodo para lanzar dados mediante codigo o al hacer clic.
    api.dice_box.prototype.start_throw = function(antesDeLanzar, despuesDeLanzar) {
        var caja = this;
        if (caja.rolling) return;

        var vector = { x: (aleatorio() * 2 - 1) * caja.w, y: -(aleatorio() * 2 - 1) * caja.h };
        var distancia = Math.sqrt(vector.x * vector.x + vector.y * vector.y);
        var impulso = (aleatorio() + 3) * distancia;
        lanzarDados(caja, vector, impulso, distancia, antesDeLanzar, despuesDeLanzar);
    }

    // Llama a este metodo para lanzar los dados en la direccion del deslizamiento.
    api.dice_box.prototype.bind_swipe = function(contenedor, antesDeLanzar, despuesDeLanzar) {
        let caja = this;
        $t.bind(contenedor, ['mousedown', 'touchstart'], function(evento) {
            evento.preventDefault();
            caja.mouse_time = (new Date()).getTime();
            caja.mouse_start = $t.get_mouse_coords(evento);
        });
        $t.bind(contenedor, ['mouseup', 'touchend'], function(evento) {
            if (caja.rolling) return; 
            if (caja.mouse_start == undefined) return;
            var coordenadasMouse = $t.get_mouse_coords(evento);
            var vector = { x: coordenadasMouse.x - caja.mouse_start.x, y: -(coordenadasMouse.y - caja.mouse_start.y) };
            caja.mouse_start = undefined;
            var distancia = Math.sqrt(vector.x * vector.x + vector.y * vector.y);
            if (distancia < Math.sqrt(caja.w * caja.h * 0.01)) return;
            var tiempoTranscurrido = (new Date()).getTime() - caja.mouse_time;
            if (tiempoTranscurrido > 2000) tiempoTranscurrido = 2000;
            var impulso = Math.sqrt((2500 - tiempoTranscurrido) / 2500) * distancia * 2;           
            lanzarDados(caja, vector, impulso, distancia, antesDeLanzar, despuesDeLanzar);
        });
    }

    function lanzarDados(caja, vector, impulso, distancia, antesDeLanzar, despuesDeLanzar) {
        var pasoAdaptativo = configuracion.usarPasoAdaptativo;

        vector.x /= distancia; vector.y /= distancia;
        var notacion = api.parse_notation(caja.diceToRoll);
        if (notacion.set.length == 0) return;
        // TODO: Como afectan muchos vectores al rendimiento?
        var vectores = caja.generate_vectors(notacion, vector, impulso);
        caja.rolling = true;
        let resultadosSolicitados = null;        

        let cantidadDados = vectores.length;
        cantidadDados = cantidadDados > 10 ? 10 : cantidadDados;
        for(let indice = 0; indice < cantidadDados; indice++) {
            let volumen = indice/10;
            if(volumen <= 0) volumen = 0.1;
            if(volumen > 1) volumen = 1;
            reproducirSonido(caja.container, volumen);
            //TODO: buscar una forma mejor de hacerlo
        }

        if (antesDeLanzar) {
            resultadosSolicitados = antesDeLanzar(notacion);
        }
        lanzar(resultadosSolicitados);

        //@param resultadosSolicitados (opcional): arreglo con los resultados deseados
        // TODO: Con este parametro la animacion es menos fluida (no se usa el paso adaptativo?).
        function lanzar(resultadosSolicitados) {
            caja.clear();
            caja.roll(vectores, resultadosSolicitados || notacion.result, function(resultadoDado) {
                notacion.result = resultadoDado;
                var resultadoTemporal = resultadoDado.join(' ');
                if (notacion.constant) {
                    if (notacion.constant > 0) resultadoTemporal += ' +' + notacion.constant;
                    else resultadoTemporal += ' -' + Math.abs(notacion.constant);
                }                
                notacion.resultTotal = (resultadoDado.reduce(function(suma, valorAuxiliar) { return suma + valorAuxiliar; }) + notacion.constant);
                if (resultadoDado.length > 1 || notacion.constant) {
                    resultadoTemporal += ' = ' + notacion.resultTotal;
                }
                notacion.resultString = resultadoTemporal;

                if (despuesDeLanzar) despuesDeLanzar(notacion);

                caja.rolling = false;
                configuracion.usarPasoAdaptativo = pasoAdaptativo;
            });
        }
    }
       
    // TODO: Estos metodos no necesitan ser publicos, pero deben acceder a las propiedades de la instancia.
    api.dice_box.prototype.generate_vectors = function(notacion, vector, impulso) {
        var vectores = [];
        for (var indice in notacion.set) {
            var vectorVariado = crearVectorAleatorio(vector);
            var posicion = {
                x: this.w * (vectorVariado.x > 0 ? -1 : 1) * 0.9,
                y: this.h * (vectorVariado.y > 0 ? -1 : 1) * 0.9,
                z: aleatorio() * 200 + 200
            };
            var factorProyeccion = Math.abs(vectorVariado.x / vectorVariado.y);
            if (factorProyeccion > 1.0) posicion.y /= factorProyeccion; else posicion.x *= factorProyeccion;
            var vectorVelocidad = crearVectorAleatorio(vector);
            var velocidad = { x: vectorVelocidad.x * impulso, y: vectorVelocidad.y * impulso, z: -10 };
            var inercia = CONSTANTES.inerciaDados[notacion.set[indice]];
            var angulo = {
                x: -(aleatorio() * vectorVariado.y * 5 + inercia * vectorVariado.y),
                y: aleatorio() * vectorVariado.x * 5 + inercia * vectorVariado.x,
                z: 0
            };
            var eje = { x: aleatorio(), y: aleatorio(), z: aleatorio(), a: aleatorio() };
            vectores.push({ set: notacion.set[indice], pos: posicion, velocity: velocidad, angle: angulo, axis: eje });
        }
        return vectores;
    }

    api.dice_box.prototype.create_dice = function(tipo, posicion, velocidad, angulo, eje) {
        var dado = dados3D['create_' + tipo]();
        dado.castShadow = true;
        dado.dice_type = tipo;
        dado.body = new CANNON.RigidBody(CONSTANTES.masaDados[tipo],
                dado.geometry.cannon_shape, this.dice_body_material);
        dado.body.position.set(posicion.x, posicion.y, posicion.z);
        dado.body.quaternion.setFromAxisAngle(new CANNON.Vec3(eje.x, eje.y, eje.z), eje.a * Math.PI * 2);
        dado.body.angularVelocity.set(angulo.x, angulo.y, angulo.z);
        dado.body.velocity.set(velocidad.x, velocidad.y, velocidad.z);
        dado.body.linearDamping = 0.1;
        dado.body.angularDamping = 0.1;
        this.scene.add(dado);
        this.dices.push(dado);
        this.world.add(dado.body);
    }

    api.dice_box.prototype.check_if_throw_finished = function() {
        var resultadoTemporal = true;
        var umbral = 6;
        if (this.iteration < 10 / configuracion.frecuenciaCuadros) {
            for (var indice = 0; indice < this.dices.length; ++indice) {
                var dado = this.dices[indice];
                if (dado.dice_stopped === true) continue;
                var valorAuxiliar = dado.body.angularVelocity, valor = dado.body.velocity;
                if (Math.abs(valorAuxiliar.x) < umbral && Math.abs(valorAuxiliar.y) < umbral && Math.abs(valorAuxiliar.z) < umbral &&
                        Math.abs(valor.x) < umbral && Math.abs(valor.y) < umbral && Math.abs(valor.z) < umbral) {
                    if (dado.dice_stopped) {
                        if (this.iteration - dado.dice_stopped > 3) {
                            dado.dice_stopped = true;
                            continue;
                        }
                    }
                    else dado.dice_stopped = this.iteration;
                    resultadoTemporal = false;
                }
                else {
                    dado.dice_stopped = undefined;
                    resultadoTemporal = false;
                }
            }
        }
        return resultadoTemporal;
    }

    api.dice_box.prototype.emulate_throw = function() {
        while (!this.check_if_throw_finished()) {
            ++this.iteration;
            this.world.step(configuracion.frecuenciaCuadros);
        }
        return obtenerValoresDados(this.dices);
    }

    api.dice_box.prototype.__animate = function(idHilo) {
        var tiempo = (new Date()).getTime();
        var diferenciaTiempo = (tiempo - this.last_time) / 1000;
        if (diferenciaTiempo > 3) diferenciaTiempo = configuracion.frecuenciaCuadros;
        ++this.iteration;
        if (configuracion.usarPasoAdaptativo) {
            while (diferenciaTiempo > configuracion.frecuenciaCuadros * 1.1) {
                this.world.step(configuracion.frecuenciaCuadros);
                diferenciaTiempo -= configuracion.frecuenciaCuadros;
            }
            this.world.step(diferenciaTiempo);
        }
        else {
            this.world.step(configuracion.frecuenciaCuadros);
        }
        for (var indice in this.scene.children) {
            var objeto = this.scene.children[indice];
            if (objeto.body != undefined) {
                objeto.position.copy(objeto.body.position);
                objeto.quaternion.copy(objeto.body.quaternion);
            }
        }
        this.renderer.render(this.scene, this.camera);
        this.last_time = this.last_time ? tiempo : (new Date()).getTime();
        if (this.running == idHilo && this.check_if_throw_finished()) {
            this.running = false;
            if (this.callback) this.callback.call(this, obtenerValoresDados(this.dices));
        }
        if (this.running == idHilo) {
            (function(valorIntermedio, idHilo, pasoAdaptativo) {
                if (!pasoAdaptativo && diferenciaTiempo < configuracion.frecuenciaCuadros) {
                    setTimeout(function() { requestAnimationFrame(function() { valorIntermedio.__animate(idHilo); }); },
                        (configuracion.frecuenciaCuadros - diferenciaTiempo) * 1000);
                }
                else requestAnimationFrame(function() { valorIntermedio.__animate(idHilo); });
            })(this, idHilo, configuracion.usarPasoAdaptativo);
        }
    }

    api.dice_box.prototype.clear = function() {
        this.running = false;
        var dado;
        while (dado = this.dices.pop()) {
            this.scene.remove(dado); 
            if (dado.body) this.world.remove(dado.body);
        }
        if (this.pane) this.scene.remove(this.pane);
        this.renderer.render(this.scene, this.camera);
        var caja = this;
        setTimeout(function() { caja.renderer.render(caja.scene, caja.camera); }, 100);
    }

    api.dice_box.prototype.prepare_dices_for_roll = function(vectores) {
        this.clear();
        this.iteration = 0;
        for (var indice in vectores) {
            this.create_dice(vectores[indice].set, vectores[indice].pos, vectores[indice].velocity,
                    vectores[indice].angle, vectores[indice].axis);
        }
    }

    api.dice_box.prototype.roll = function(vectores, valores, alFinalizar) {
        this.prepare_dices_for_roll(vectores);
        if (valores != undefined && valores.length) {
            configuracion.usarPasoAdaptativo = false;
            var resultadoTemporal = this.emulate_throw();
            this.prepare_dices_for_roll(vectores);
            for (var indice in resultadoTemporal)
                desplazarCarasDado(this.dices[indice], valores[indice], resultadoTemporal[indice]);
        }
        this.callback = alFinalizar;
        this.running = (new Date()).getTime();
        this.last_time = 0;
        this.__animate(this.running);
    }

    api.dice_box.prototype.search_dice_by_mouse = function(evento) {
        var coordenadasMouse = $t.get_mouse_coords(evento);
        var intersecciones = (new THREE.Raycaster(this.camera.position, 
                    (new THREE.Vector3((coordenadasMouse.x - this.cw) / this.aspect,
                                       1 - (coordenadasMouse.y - this.ch) / this.aspect, this.w / 9))
                    .sub(this.camera.position).normalize())).intersectObjects(this.dices);
        if (intersecciones.length) return intersecciones[0].object.userData;
    }


    // FUNCIONES PUBLICAS

    // Valida la notacion de los dados.
    // La notacion debe tener el formato "1d4+2d6".
    api.parse_notation = function(notacion) {
        var partesNotacion = notacion.split('@');
        var patronDados = /\s*(\d*)([a-z]+)(\d+)(\s*(\+|\-)\s*(\d+)){0,1}\s*(\+|$)/gi;
        var patronResultados = /(\b)*(\d+)(\b)*/gi;
        var notacionParseada = { 
            set: [], // dados que se lanzaran
            constant: 0, // modificador que se suma al resultado
            result: [], // resultado de cada dado
            resultTotal: 0, // suma de los dados y el modificador
            resultString: '', // resultado listo para mostrar
            error: false // indica si la notacion de entrada no es valida
        }; 
        var resultadoTemporal;
        // Recorre cada parte de la notacion y anade los dados y modificadores al resultado.
        while (resultadoTemporal = patronDados.exec(partesNotacion[0])) {
            var comando = resultadoTemporal[2];
            if (comando != 'd') { notacionParseada.error = true; continue; }
            var cantidad = parseInt(resultadoTemporal[1]);
            if (resultadoTemporal[1] == '') cantidad = 1;
            var tipo = 'd' + resultadoTemporal[3];
            if (CONSTANTES.tiposConocidos.indexOf(tipo) == -1) { notacionParseada.error = true; continue; }
            while (cantidad--) notacionParseada.set.push(tipo);
            if (resultadoTemporal[5] && resultadoTemporal[6]) {
                if (resultadoTemporal[5] == '+') notacionParseada.constant += parseInt(resultadoTemporal[6]);
                else notacionParseada.constant -= parseInt(resultadoTemporal[6]);
            }
        }
        while (resultadoTemporal = patronResultados.exec(partesNotacion[1])) {
            notacionParseada.result.push(parseInt(resultadoTemporal[2]));
        }
        return notacionParseada;
    }

    api.stringify_notation = function(notacionNormalizada) {
        var conteoDados = {}, notacion = '';
        for (var indice in notacionNormalizada.set) 
            if (!conteoDados[notacionNormalizada.set[indice]]) conteoDados[notacionNormalizada.set[indice]] = 1; else ++conteoDados[notacionNormalizada.set[indice]];
        for (var indice in conteoDados) {
            if (notacion.length) notacion += ' + ';
            notacion += (conteoDados[indice] > 1 ? conteoDados[indice] : '') + indice;
        }
        if (notacionNormalizada.constant) {
            if (notacionNormalizada.constant > 0) notacion += ' + ' + notacionNormalizada.constant;
            else notacion += ' - ' + Math.abs(notacionNormalizada.constant);
        }
        return notacion;
    }
    
    // FUNCIONES PRIVADAS

    // Geometrias de dados.
    let dados3D = {};

    dados3D.create_d4 = function() {
        if (!this.d4_geometry) this.d4_geometry = crearGeometriaD4(configuracion.escala * 1.2);
        if (!this.d4_material) this.d4_material = new THREE.MeshFaceMaterial(
                crearMaterialesD4(configuracion.escala / 2, configuracion.escala * 2, CONSTANTES.etiquetasD4[0]));
        return new THREE.Mesh(this.d4_geometry, this.d4_material);
    }

    dados3D.create_d6 = function() {
        if (!this.d6_geometry) this.d6_geometry = crearGeometriaD6(configuracion.escala * 1.1);
        if (!this.dice_material) this.dice_material = new THREE.MeshFaceMaterial(
                crearMaterialesDados(CONSTANTES.etiquetasEstandarCarasD20, configuracion.escala / 2, 0.9));
        return new THREE.Mesh(this.d6_geometry, this.dice_material);
    }

    dados3D.create_d8 = function() {
        if (!this.d8_geometry) this.d8_geometry = crearGeometriaD8(configuracion.escala);
        if (!this.dice_material) this.dice_material = new THREE.MeshFaceMaterial(
                crearMaterialesDados(CONSTANTES.etiquetasEstandarCarasD20, configuracion.escala / 2, 1.4));
        return new THREE.Mesh(this.d8_geometry, this.dice_material);
    }

    dados3D.create_d9 = function() {
        if (!this.d10_geometry) this.d10_geometry = crearGeometriaD10(configuracion.escala * 0.9);
        if (!this.dice_material) this.dice_material = new THREE.MeshFaceMaterial(
                crearMaterialesDados(CONSTANTES.etiquetasEstandarCarasD20, configuracion.escala / 2, 1.0));
        return new THREE.Mesh(this.d10_geometry, this.dice_material);
    }

    dados3D.create_d10 = function() {
        if (!this.d10_geometry) this.d10_geometry = crearGeometriaD10(configuracion.escala * 0.9);
        if (!this.dice_material) this.dice_material = new THREE.MeshFaceMaterial(
                crearMaterialesDados(CONSTANTES.etiquetasEstandarCarasD20, configuracion.escala / 2, 1.0));
        return new THREE.Mesh(this.d10_geometry, this.dice_material);
    }

    dados3D.create_d12 = function() {
        if (!this.d12_geometry) this.d12_geometry = crearGeometriaD12(configuracion.escala * 0.9);
        if (!this.dice_material) this.dice_material = new THREE.MeshFaceMaterial(
                crearMaterialesDados(CONSTANTES.etiquetasEstandarCarasD20, configuracion.escala / 2, 1.0));
        return new THREE.Mesh(this.d12_geometry, this.dice_material);
    }

    dados3D.create_d20 = function() {
        if (!this.d20_geometry) this.d20_geometry = crearGeometriaD20(configuracion.escala);
        if (!this.dice_material) this.dice_material = new THREE.MeshFaceMaterial(
                crearMaterialesDados(CONSTANTES.etiquetasEstandarCarasD20, configuracion.escala / 2, 1.2));
        return new THREE.Mesh(this.d20_geometry, this.dice_material);
    }

    dados3D.create_d100 = function() {
        if (!this.d10_geometry) this.d10_geometry = crearGeometriaD10(configuracion.escala * 0.9);
        if (!this.d100_material) this.d100_material = new THREE.MeshFaceMaterial(
                crearMaterialesDados(CONSTANTES.etiquetasEstandarCarasD100, configuracion.escala / 2, 1.5));
        return new THREE.Mesh(this.d10_geometry, this.d100_material);
    }
    
    function crearMaterialesDados(etiquetasCaras, tamano, margen) {
        function crearTexturaTexto(texto, color, colorFondo) {
            if (texto == undefined) return null;
            var lienzo = document.createElement("canvas");
            var contexto = lienzo.getContext("2d");
            var tamanoTextura = calcularTamanoTextura(tamano + tamano * 2 * margen) * 2;
            lienzo.width = lienzo.height = tamanoTextura;
            contexto.font = tamanoTextura / (1 + 2 * margen) + "pt Arial";
            contexto.fillStyle = colorFondo;
            contexto.fillRect(0, 0, lienzo.width, lienzo.height);
            contexto.textAlign = "center";
            contexto.textBaseline = "middle";
            contexto.fillStyle = color;
            contexto.fillText(texto, lienzo.width / 2, lienzo.height / 2);
            if (texto == '6' || texto == '9') {
                contexto.fillText('  .', lienzo.width / 2, lienzo.height / 2);
            }
            var textura = new THREE.Texture(lienzo);
            textura.needsUpdate = true;
            return textura;
        }
        var materiales = [];
        for (var indice = 0; indice < etiquetasCaras.length; ++indice)
            materiales.push(new THREE.MeshPhongMaterial($t.copyto(configuracion.opcionesMaterial,
                        { map: crearTexturaTexto(etiquetasCaras[indice], configuracion.colorEtiqueta, configuracion.colorDado) })));
        return materiales;
    }

    function crearMaterialesD4(tamano, margen, etiquetas) {
        function crearTextoD4(texto, color, colorFondo) {
            var lienzo = document.createElement("canvas");
            var contexto = lienzo.getContext("2d");
            var tamanoTextura = calcularTamanoTextura(tamano + margen) * 2;
            lienzo.width = lienzo.height = tamanoTextura;
            contexto.font = (tamanoTextura - margen) * 0.5 + "pt Arial";
            contexto.fillStyle = colorFondo;
            contexto.fillRect(0, 0, lienzo.width, lienzo.height);
            contexto.textAlign = "center";
            contexto.textBaseline = "middle";
            contexto.fillStyle = color;
            for (var indice in texto) {
                contexto.fillText(texto[indice], lienzo.width / 2,
                        lienzo.height / 2 - tamanoTextura * 0.3);
                contexto.translate(lienzo.width / 2, lienzo.height / 2);
                contexto.rotate(Math.PI * 2 / 3);
                contexto.translate(-lienzo.width / 2, -lienzo.height / 2);
            }
            var textura = new THREE.Texture(lienzo);
            textura.needsUpdate = true;
            return textura;
        }
        var materiales = [];
        for (var indice = 0; indice < etiquetas.length; ++indice)
            materiales.push(new THREE.MeshPhongMaterial($t.copyto(configuracion.opcionesMaterial,
                        { map: crearTextoD4(etiquetas[indice], configuracion.colorEtiqueta, configuracion.colorDado) })));
        return materiales;
    }

    function crearGeometriaD4(radio) {
        var vertices = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]];
        var caras = [[1, 0, 2, 1], [0, 1, 3, 2], [0, 3, 2, 3], [1, 2, 3, 4]];
        return crearGeometria(vertices, caras, radio, -0.1, Math.PI * 7 / 6, 0.96);
    }

    function crearGeometriaD6(radio) {
        var vertices = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
                [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
        var caras = [[0, 3, 2, 1, 1], [1, 2, 6, 5, 2], [0, 1, 5, 4, 3],
                [3, 7, 6, 2, 4], [0, 4, 7, 3, 5], [4, 5, 6, 7, 6]];
        return crearGeometria(vertices, caras, radio, 0.1, Math.PI / 4, 0.96);
    }

    function crearGeometriaD8(radio) {
        var vertices = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
        var caras = [[0, 2, 4, 1], [0, 4, 3, 2], [0, 3, 5, 3], [0, 5, 2, 4], [1, 3, 4, 5],
                [1, 4, 2, 6], [1, 2, 5, 7], [1, 5, 3, 8]];
        return crearGeometria(vertices, caras, radio, 0, -Math.PI / 4 / 2, 0.965);
    }

    function crearGeometriaD10(radio) {
        var valorAuxiliar = Math.PI * 2 / 10, cosenoPaso = Math.cos(valorAuxiliar), altura = 0.105, valor = -1;
        var vertices = [];
        for (var indice = 0, anguloActual = 0; indice < 10; ++indice, anguloActual += valorAuxiliar)
            vertices.push([Math.cos(anguloActual), Math.sin(anguloActual), altura * (indice % 2 ? 1 : -1)]);
        vertices.push([0, 0, -1]); vertices.push([0, 0, 1]);
        var caras = [[5, 7, 11, 0], [4, 2, 10, 1], [1, 3, 11, 2], [0, 8, 10, 3], [7, 9, 11, 4],
                [8, 6, 10, 5], [9, 1, 11, 6], [2, 0, 10, 7], [3, 5, 11, 8], [6, 4, 10, 9],
                [1, 0, 2, valor], [1, 2, 3, valor], [3, 2, 4, valor], [3, 4, 5, valor], [5, 4, 6, valor],
                [5, 6, 7, valor], [7, 6, 8, valor], [7, 8, 9, valor], [9, 8, 0, valor], [9, 0, 1, valor]];
        return crearGeometria(vertices, caras, radio, 0, Math.PI * 6 / 5, 0.945);
    }

    function crearGeometriaD12(radio) {
        var phi = (1 + Math.sqrt(5)) / 2, phiInverso = 1 / phi;
        var vertices = [[0, phiInverso, phi], [0, phiInverso, -phi], [0, -phiInverso, phi], [0, -phiInverso, -phi], [phi, 0, phiInverso],
                [phi, 0, -phiInverso], [-phi, 0, phiInverso], [-phi, 0, -phiInverso], [phiInverso, phi, 0], [phiInverso, -phi, 0], [-phiInverso, phi, 0],
                [-phiInverso, -phi, 0], [1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1],
                [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]];
        var caras = [[2, 14, 4, 12, 0, 1], [15, 9, 11, 19, 3, 2], [16, 10, 17, 7, 6, 3], [6, 7, 19, 11, 18, 4],
                [6, 18, 2, 0, 16, 5], [18, 11, 9, 14, 2, 6], [1, 17, 10, 8, 13, 7], [1, 13, 5, 15, 3, 8],
                [13, 8, 12, 4, 5, 9], [5, 4, 14, 9, 15, 10], [0, 12, 8, 10, 16, 11], [3, 19, 7, 17, 1, 12]];
        return crearGeometria(vertices, caras, radio, 0.2, -Math.PI / 4 / 2, 0.968);
    }

    function crearGeometriaD20(radio) {
        var valorIntermedio = (1 + Math.sqrt(5)) / 2;
        var vertices = [[-1, valorIntermedio, 0], [1, valorIntermedio, 0 ], [-1, -valorIntermedio, 0], [1, -valorIntermedio, 0],
                [0, -1, valorIntermedio], [0, 1, valorIntermedio], [0, -1, -valorIntermedio], [0, 1, -valorIntermedio],
                [valorIntermedio, 0, -1], [valorIntermedio, 0, 1], [-valorIntermedio, 0, -1], [-valorIntermedio, 0, 1]];
        var caras = [[0, 11, 5, 1], [0, 5, 1, 2], [0, 1, 7, 3], [0, 7, 10, 4], [0, 10, 11, 5],
                [1, 5, 9, 6], [5, 11, 4, 7], [11, 10, 2, 8], [10, 7, 6, 9], [7, 1, 8, 10],
                [3, 9, 4, 11], [3, 4, 2, 12], [3, 2, 6, 13], [3, 6, 8, 14], [3, 8, 9, 15],
                [4, 9, 5, 16], [2, 4, 11, 17], [6, 2, 10, 18], [8, 6, 7, 19], [9, 8, 1, 20]];
        return crearGeometria(vertices, caras, radio, -0.2, -Math.PI / 4 / 2, 0.955);
    }

    // UTILIDADES

    function aleatorio() {
        return Math.random();
    }

    function crearForma(vertices, caras, radio) {
        var verticesFisicos = new Array(vertices.length), carasFisicas = new Array(caras.length);
        for (var indice = 0; indice < vertices.length; ++indice) {
            var valor = vertices[indice];
            verticesFisicos[indice] = new CANNON.Vec3(valor.x * radio, valor.y * radio, valor.z * radio);
        }
        for (var indice = 0; indice < caras.length; ++indice) {
            carasFisicas[indice] = caras[indice].slice(0, caras[indice].length - 1);
        }
        return new CANNON.ConvexPolyhedron(verticesFisicos, carasFisicas);
    }

    function crearGeometriaBase(vertices, caras, radio, margenPestana, anguloFase) {
        var geometria = new THREE.Geometry();
        for (var indice = 0; indice < vertices.length; ++indice) {
            var verticeGeometria = vertices[indice].multiplyScalar(radio);
            verticeGeometria.index = geometria.vertices.push(verticeGeometria) - 1;
        }
        for (var indice = 0; indice < caras.length; ++indice) {
            var indicesCara = caras[indice], cantidadLados = indicesCara.length - 1;
            var anguloCara = Math.PI * 2 / cantidadLados;
            for (var indiceJ = 0; indiceJ < cantidadLados - 2; ++indiceJ) {
                geometria.faces.push(new THREE.Face3(indicesCara[0], indicesCara[indiceJ + 1], indicesCara[indiceJ + 2], [geometria.vertices[indicesCara[0]],
                            geometria.vertices[indicesCara[indiceJ + 1]], geometria.vertices[indicesCara[indiceJ + 2]]], 0, indicesCara[cantidadLados] + 1));
                geometria.faceVertexUvs[0].push([
                        new THREE.Vector2((Math.cos(anguloFase) + 1 + margenPestana) / 2 / (1 + margenPestana),
                            (Math.sin(anguloFase) + 1 + margenPestana) / 2 / (1 + margenPestana)),
                        new THREE.Vector2((Math.cos(anguloCara * (indiceJ + 1) + anguloFase) + 1 + margenPestana) / 2 / (1 + margenPestana),
                            (Math.sin(anguloCara * (indiceJ + 1) + anguloFase) + 1 + margenPestana) / 2 / (1 + margenPestana)),
                        new THREE.Vector2((Math.cos(anguloCara * (indiceJ + 2) + anguloFase) + 1 + margenPestana) / 2 / (1 + margenPestana),
                            (Math.sin(anguloCara * (indiceJ + 2) + anguloFase) + 1 + margenPestana) / 2 / (1 + margenPestana))]);
            }
        }
        geometria.computeFaceNormals();
        geometria.boundingSphere = new THREE.Sphere(new THREE.Vector3(), radio);
        return geometria;
    }

    function crearGeometriaBiselada(vectores, caras, bisel) {
        var vectoresBiselados = [], carasBiseladas = [], carasDeVertice = new Array(vectores.length);
        for (var indice = 0; indice < vectores.length; ++indice) carasDeVertice[indice] = [];
        for (var indice = 0; indice < caras.length; ++indice) {
            var indicesCara = caras[indice], cantidadLados = indicesCara.length - 1;
            var centroCara = new THREE.Vector3();
            var cara = new Array(cantidadLados);
            for (var indiceJ = 0; indiceJ < cantidadLados; ++indiceJ) {
                var verticeTemporal = vectores[indicesCara[indiceJ]].clone();
                centroCara.add(verticeTemporal);
                carasDeVertice[indicesCara[indiceJ]].push(cara[indiceJ] = vectoresBiselados.push(verticeTemporal) - 1);
            }
            centroCara.divideScalar(cantidadLados);
            for (var indiceJ = 0; indiceJ < cantidadLados; ++indiceJ) {
                var verticeTemporal = vectoresBiselados[cara[indiceJ]];
                verticeTemporal.subVectors(verticeTemporal, centroCara).multiplyScalar(bisel).addVectors(verticeTemporal, centroCara);
            }
            cara.push(indicesCara[cantidadLados]);
            carasBiseladas.push(cara);
        }
        for (var indice = 0; indice < caras.length - 1; ++indice) {
            for (var indiceJ = indice + 1; indiceJ < caras.length; ++indiceJ) {
                var pares = [], ultimoIndiceM = -1;
                for (var indiceM = 0; indiceM < caras[indice].length - 1; ++indiceM) {
                    var indiceN = caras[indiceJ].indexOf(caras[indice][indiceM]);
                    if (indiceN >= 0 && indiceN < caras[indiceJ].length - 1) {
                        if (ultimoIndiceM >= 0 && indiceM != ultimoIndiceM + 1) pares.unshift([indice, indiceM], [indiceJ, indiceN]);
                        else pares.push([indice, indiceM], [indiceJ, indiceN]);
                        ultimoIndiceM = indiceM;
                    }
                }
                if (pares.length != 4) continue;
                carasBiseladas.push([carasBiseladas[pares[0][0]][pares[0][1]],
                        carasBiseladas[pares[1][0]][pares[1][1]],
                        carasBiseladas[pares[3][0]][pares[3][1]],
                        carasBiseladas[pares[2][0]][pares[2][1]], -1]);
            }
        }
        for (var indice = 0; indice < carasDeVertice.length; ++indice) {
            var carasFisicas = carasDeVertice[indice], cara = [carasFisicas[0]], cantidad = carasFisicas.length - 1;
            while (cantidad) {
                for (var indiceM = caras.length; indiceM < carasBiseladas.length; ++indiceM) {
                    var indiceVerticeEncontrado = carasBiseladas[indiceM].indexOf(cara[cara.length - 1]);
                    if (indiceVerticeEncontrado >= 0 && indiceVerticeEncontrado < 4) {
                        if (--indiceVerticeEncontrado == -1) indiceVerticeEncontrado = 3;
                        var siguienteVertice = carasBiseladas[indiceM][indiceVerticeEncontrado];
                        if (carasFisicas.indexOf(siguienteVertice) >= 0) {
                            cara.push(siguienteVertice);
                            break;
                        }
                    }
                }
                --cantidad;
            }
            cara.push(-1);
            carasBiseladas.push(cara);
        }
        return { vectores: vectoresBiselados, caras: carasBiseladas };
    }

    function crearGeometria(vertices, caras, radio, margenPestana, anguloFase, bisel) {
        var vectores = new Array(vertices.length);
        for (var indice = 0; indice < vertices.length; ++indice) {
            vectores[indice] = (new THREE.Vector3).fromArray(vertices[indice]).normalize();
        }
        var geometriaBiselada = crearGeometriaBiselada(vectores, caras, bisel);
        var geometria = crearGeometriaBase(geometriaBiselada.vectores, geometriaBiselada.caras, radio, margenPestana, anguloFase);
        // Geometria sin bisel.
        geometria.cannon_shape = crearForma(vectores, caras, radio);
        return geometria;
    }

    function calcularTamanoTextura(aproximado) {
        return Math.pow(2, Math.floor(Math.log(aproximado) / Math.log(2)));
    }

    function crearVectorAleatorio(vector) {
        var anguloAleatorio = aleatorio() * Math.PI / 5 - Math.PI / 5 / 2;
        var vectorVariado = {
            x: vector.x * Math.cos(anguloAleatorio) - vector.y * Math.sin(anguloAleatorio),
            y: vector.x * Math.sin(anguloAleatorio) + vector.y * Math.cos(anguloAleatorio)
        };
        if (vectorVariado.x == 0) vectorVariado.x = 0.01;
        if (vectorVariado.y == 0) vectorVariado.y = 0.01;
        return vectorVariado;
    }

    // Determina que cara queda hacia arriba al terminar el lanzamiento.
    function obtenerValorDado(dado) {
        var vector = new THREE.Vector3(0, 0, dado.dice_type == 'd4' ? -1 : 1);
        var caraMasCercana, anguloMasCercano = Math.PI * 2;
        for (var indice = 0, limite = dado.geometry.faces.length; indice < limite; ++indice) {
            var cara = dado.geometry.faces[indice];
            if (cara.materialIndex == 0) continue;
            var angulo = cara.normal.clone().applyQuaternion(dado.body.quaternion).angleTo(vector);
            if (angulo < anguloMasCercano) {
                anguloMasCercano = angulo;
                caraMasCercana = cara;
            }
        }
        var indiceMaterial = caraMasCercana ? caraMasCercana.materialIndex - 1 : -1; // TODO: posible error; a veces la cara mas cercana no esta definida.
        if (dado.dice_type == 'd100') indiceMaterial *= 10;
        if (dado.dice_type == 'd10' && indiceMaterial == 0) indiceMaterial = 10;
        return indiceMaterial;
    }

    function obtenerValoresDados(dados) {
        var valores = [];
        for (var indice = 0, limite = dados.length; indice < limite; ++indice) {
            valores.push(obtenerValorDado(dados[indice]));
        }
        return valores;
    }

    function desplazarCarasDado(dado, valorDado, resultadoTemporal) {
        var rango = CONSTANTES.rangoCarasDado[dado.dice_type];
        if (dado.dice_type == 'd10' && valorDado == 10) valorDado = 0;
        if (!(valorDado >= rango[0] && valorDado <= rango[1])) return;
        var desfase = valorDado - resultadoTemporal;
        var geometria = dado.geometry.clone();
        for (var indice = 0, limite = geometria.faces.length; indice < limite; ++indice) {
            var indiceMaterial = geometria.faces[indice].materialIndex;
            if (indiceMaterial == 0) continue;
            indiceMaterial += desfase - 1;
            while (indiceMaterial > rango[1]) indiceMaterial -= rango[1];
            while (indiceMaterial < rango[0]) indiceMaterial += rango[1];
            geometria.faces[indice].materialIndex = indiceMaterial + 1;
        }
        if (dado.dice_type == 'd4' && desfase != 0) {
            if (desfase < 0) desfase += 4;
            dado.material = new THREE.MeshFaceMaterial(
                    crearMaterialesD4(configuracion.escala / 2, configuracion.escala * 2, CONSTANTES.etiquetasD4[desfase]));
        }
        dado.geometry = geometria;
    }
    
    function reproducirSonido() {}

    return api;
}());

