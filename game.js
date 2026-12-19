(() => {
      "use strict";

      const W = 31;
      const H = 21;
      const dungeonEl = document.getElementById("dungeon");
      const classGrid = document.getElementById("classGrid");
      const classPanel = document.getElementById("classPanel");
      const raceGrid = document.getElementById("raceGrid");
      const CLASSES = {
        mago: { name: "Mago", icon: "✦", note: "Maestro arcano", hitDie: 6, skill: "Rayo arcano", skillDamage: 10 },
        paladin: { name: "Paladín", icon: "♜", note: "Fe inquebrantable", hitDie: 10, skill: "Golpe sagrado", skillDamage: 9, heal: 2 },
        hechicero: { name: "Hechicero", icon: "✧", note: "Magia innata", hitDie: 6, skill: "Estallido caótico", skillDamage: 12 },
        brujo: { name: "Brujo", icon: "☽", note: "Pacto sombrío", hitDie: 8, skill: "Maldición abisal", skillDamage: 10, heal: 2 },
        guerrero: { name: "Guerrero", icon: "⚔", note: "Veterano de batalla", hitDie: 10, skill: "Golpe demoledor", skillDamage: 10 },
        picaro: { name: "Pícaro", icon: "🗡", note: "Rápido y letal", hitDie: 8, skill: "Ataque furtivo", skillDamage: 13 },
        explorador: { name: "Explorador", icon: "➶", note: "Cazador de las ruinas", hitDie: 10, skill: "Flecha certera", skillDamage: 11 },
        artificer: { name: "Artífice", icon: "⚙", note: "Ingenio y alquimia", hitDie: 8, skill: "Bomba alquímica", skillDamage: 11 },
        barbaro: { name: "Bárbaro", icon: "◆", note: "Furia indomable", hitDie: 12, skill: "Furia devastadora", skillDamage: 12 },
        druida: { name: "Druida", icon: "♧", note: "Vínculo natural", hitDie: 8, skill: "Zarzas vivientes", skillDamage: 9, heal: 4 },
        bardo: { name: "Bardo", icon: "♫", note: "Voz inspiradora", hitDie: 8, skill: "Nota discordante", skillDamage: 9, heal: 3 },
        monje: { name: "Monje", icon: "☯", note: "Disciplina y equilibrio", hitDie: 8, skill: "Palma resonante", skillDamage: 11 },
        clerigo: { name: "Clérigo", icon: "✚", note: "Guardián de la luz", hitDie: 8, skill: "Luz restauradora", skillDamage: 8, heal: 7 }
      };
      const CLASS_PROFICIENCIES = {
        mago: { saves: ["INT", "SAB"], armor: ["Ninguna"], weapons: ["Dagas", "dardos", "hondas", "bastones", "ballestas ligeras"], tools: [], skills: ["Arcanos", "Historia", "Perspicacia", "Investigación", "Medicina", "Religión"], skillChoices: 2 },
        paladin: { saves: ["SAB", "CAR"], armor: ["Ligera", "media", "pesada", "escudos"], weapons: ["Simples", "marciales"], tools: [], skills: ["Atletismo", "Perspicacia", "Intimidación", "Medicina", "Persuasión", "Religión"], skillChoices: 2 },
        hechicero: { saves: ["CON", "CAR"], armor: ["Ninguna"], weapons: ["Dagas", "dardos", "hondas", "bastones", "ballestas ligeras"], tools: [], skills: ["Arcanos", "Engaño", "Perspicacia", "Intimidación", "Persuasión", "Religión"], skillChoices: 2 },
        brujo: { saves: ["SAB", "CAR"], armor: ["Ligera"], weapons: ["Simples"], tools: [], skills: ["Arcanos", "Engaño", "Historia", "Intimidación", "Investigación", "Naturaleza", "Religión"], skillChoices: 2 },
        guerrero: { saves: ["FUE", "CON"], armor: ["Ligera", "media", "pesada", "escudos"], weapons: ["Simples", "marciales"], tools: [], skills: ["Acrobacias", "Trato con animales", "Atletismo", "Historia", "Perspicacia", "Intimidación", "Percepción", "Supervivencia"], skillChoices: 2 },
        picaro: { saves: ["DES", "INT"], armor: ["Ligera"], weapons: ["Simples", "ballestas de mano", "espadas largas", "estoques", "espadas cortas"], tools: ["Herramientas de ladrón"], skills: ["Acrobacias", "Atletismo", "Engaño", "Perspicacia", "Intimidación", "Investigación", "Percepción", "Interpretación", "Persuasión", "Juego de manos", "Sigilo"], skillChoices: 4 },
        explorador: { saves: ["FUE", "DES"], armor: ["Ligera", "media", "escudos"], weapons: ["Simples", "marciales"], tools: [], skills: ["Trato con animales", "Atletismo", "Perspicacia", "Investigación", "Naturaleza", "Percepción", "Sigilo", "Supervivencia"], skillChoices: 3 },
        artificer: { saves: ["CON", "INT"], armor: ["Ligera", "media", "escudos"], weapons: ["Simples", "ballestas de mano"], tools: ["Herramientas de manitas"], skills: ["Arcanos", "Historia", "Investigación", "Medicina", "Naturaleza", "Percepción", "Juego de manos"], skillChoices: 2, original: true },
        barbaro: { saves: ["FUE", "CON"], armor: ["Ligera", "media", "escudos"], weapons: ["Simples", "marciales"], tools: [], skills: ["Trato con animales", "Atletismo", "Intimidación", "Naturaleza", "Percepción", "Supervivencia"], skillChoices: 2 },
        druida: { saves: ["INT", "SAB"], armor: ["Ligera y media (no metálicas)", "escudos (no metálicos)"], weapons: ["Garrotes", "dagas", "dardos", "jabalinas", "mazas", "bastones", "cimitarras", "hoces", "hondas", "lanzas"], tools: ["Kit de herboristería"], skills: ["Arcanos", "Trato con animales", "Perspicacia", "Medicina", "Naturaleza", "Percepción", "Religión", "Supervivencia"], skillChoices: 2 },
        bardo: { saves: ["DES", "CAR"], armor: ["Ligera"], weapons: ["Simples", "ballestas de mano", "espadas largas", "estoques", "espadas cortas"], tools: ["Tres instrumentos musicales"], skills: ["Acrobacias", "Trato con animales", "Arcanos", "Atletismo", "Engaño", "Historia", "Perspicacia", "Intimidación", "Investigación", "Medicina", "Naturaleza", "Percepción", "Interpretación", "Persuasión", "Religión", "Juego de manos", "Sigilo", "Supervivencia"], skillChoices: 3 },
        monje: { saves: ["FUE", "DES"], armor: ["Ninguna"], weapons: ["Simples", "espadas cortas"], tools: ["Un tipo de herramienta de artesano o instrumento musical"], skills: ["Acrobacias", "Atletismo", "Historia", "Perspicacia", "Religión", "Sigilo"], skillChoices: 2 },
        clerigo: { saves: ["SAB", "CAR"], armor: ["Ligera", "media", "escudos"], weapons: ["Simples"], tools: [], skills: ["Historia", "Perspicacia", "Medicina", "Persuasión", "Religión"], skillChoices: 2 }
      };
      const ROGUE_FEATURES = {
        1: [
          { name: "Pericia", description: "Duplica la competencia en dos habilidades elegidas, o en una habilidad y herramientas de ladrón." },
          { name: "Ataque furtivo", description: "Una vez por turno, añade daño cuando golpeas con un arma sutil o a distancia y tienes ventaja." },
          { name: "Jerga de ladrones", description: "Puedes ocultar mensajes en conversaciones y reconocer señales secretas." }
        ],
        2: [{ name: "Acción astuta", description: "Puedes usar una acción adicional para correr, destrabarte o esconderte." }],
        3: [
          { name: "Arquetipo pícaro", description: "Elige un arquetipo; sus rasgos aparecen en los niveles 3, 9, 13 y 17." },
          { name: "Objetivo constante (opcional)", description: "Si no te has movido, puedes obtener ventaja en un ataque a cambio de perder el movimiento restante del turno." }
        ],
        4: [{ name: "Mejora de característica", description: "Aumenta tus características o elige una dote si el DM las permite." }],
        5: [{ name: "Esquiva asombrosa", description: "Usa tu reacción para reducir a la mitad el daño de un ataque que puedas ver." }],
        6: [{ name: "Pericia", description: "Elige dos competencias adicionales para obtener Pericia." }],
        7: [{ name: "Evasión", description: "En ciertos efectos de área, una salvación de Destreza exitosa evita todo el daño." }],
        8: [{ name: "Mejora de característica", description: "Aumenta tus características o elige una dote si el DM las permite." }],
        9: [{ name: "Rasgo de arquetipo", description: "Obtienes un rasgo de tu arquetipo pícaro." }],
        10: [{ name: "Mejora de característica", description: "Aumenta tus características o elige una dote si el DM las permite." }],
        11: [{ name: "Talento confiable", description: "En pruebas de habilidad competentes, trata los resultados de 9 o menos en el d20 como 10." }],
        12: [{ name: "Mejora de característica", description: "Aumenta tus características o elige una dote si el DM las permite." }],
        13: [{ name: "Rasgo de arquetipo", description: "Obtienes un rasgo de tu arquetipo pícaro." }],
        14: [{ name: "Sentido ciego", description: "Si puedes oír, percibes criaturas ocultas o invisibles a 10 pies o menos." }],
        15: [{ name: "Mente resbaladiza", description: "Obtienes competencia en salvaciones de Sabiduría." }],
        16: [{ name: "Mejora de característica", description: "Aumenta tus características o elige una dote si el DM las permite." }],
        17: [{ name: "Rasgo de arquetipo", description: "Obtienes un rasgo de tu arquetipo pícaro." }],
        18: [{ name: "Elusivo", description: "Mientras no estés incapacitado, los ataques contra ti no tienen ventaja." }],
        19: [{ name: "Mejora de característica", description: "Aumenta tus características o elige una dote si el DM las permite." }],
        20: [{ name: "Golpe de suerte", description: "Una vez por descanso corto o largo, convierte un fallo de ataque en impacto o una prueba fallida en un 20." }]
      };
      const ROGUE_ARCHETYPES = {
        assassin: {
          name: "Asesino",
          features: {
            3: [
              { name: "Asesinar", description: "Tienes ventaja contra criaturas que aún no hayan actuado; tus impactos contra criaturas sorprendidas son críticos." },
              { name: "Competencias de bonificación", description: "Obtienes competencia con kits de disfraz y de envenenador." }
            ],
            9: [{ name: "Experiencia en infiltración", description: "Puedes establecer identidades falsas convincentes con preparación y recursos." }],
            13: [{ name: "Impostor", description: "Tras estudiar a alguien, puedes imitar su voz, escritura y comportamiento." }],
            17: [{ name: "Golpe mortal", description: "Un objetivo sorprendido que falle una salvación de Constitución recibe el doble de daño de tu ataque." }]
          }
        },
        thief: {
          name: "Ladrón",
          features: {
            3: [
              { name: "Manos rápidas", description: "Tu Acción astuta puede servir para Juego de manos, ciertas tareas con herramientas de ladrón o Usar un objeto." },
              { name: "Obra del segundo piso", description: "Escalas sin movimiento adicional y saltas más lejos al correr." }
            ],
            9: [{ name: "Sigilo supremo", description: "Tienes ventaja en Sigilo si no recorres más de la mitad de tu velocidad durante el turno." }],
            13: [{ name: "Usar un dispositivo mágico", description: "Puedes ignorar requisitos de clase, raza y nivel de los objetos mágicos." }],
            17: [{ name: "Reflejos del ladrón", description: "Actúas dos veces durante la primera ronda del combate, salvo que estés sorprendido." }]
          }
        }
      };
      const BARBARIAN_FEATURES = {
        1: [
          { name: "Ira", description: "Como acción adicional, entras en ira hasta 1 minuto: ventaja en pruebas y salvaciones de Fuerza, +2 al daño de ataques cuerpo a cuerpo con Fuerza y resistencia al daño contundente, perforante y cortante. No funciona con armadura pesada." },
          { name: "Defensa sin armadura", description: "Sin armadura, tu CA es 10 + DES + CON; puedes usar escudo." }
        ],
        2: [
          { name: "Sentido del peligro", description: "Ventaja en salvaciones de Destreza contra efectos que puedas ver si no estás cegado, ensordecido ni incapacitado." },
          { name: "Ataque imprudente", description: "Al primer ataque de tu turno puedes obtener ventaja en ataques cuerpo a cuerpo con Fuerza; los ataques contra ti tienen ventaja hasta tu siguiente turno." }
        ],
        3: [
          { name: "Senda primitiva", description: "Elige la Senda del guerrero tótem o la Senda de la magia salvaje." },
          { name: "Conocimiento primordial (opcional)", description: "Ganas competencia en una habilidad adicional de la lista bárbara." }
        ],
        4: [{ name: "Mejora de característica", description: "Aumenta características o elige una dote si el DM lo permite." }],
        5: [
          { name: "Ataque adicional", description: "Atacas dos veces al realizar la acción Atacar." },
          { name: "Movimiento rápido", description: "Tu velocidad aumenta 10 pies mientras no llevas armadura pesada." }
        ],
        6: [{ name: "Rasgo de senda", description: "Obtienes un rasgo de tu Senda primitiva." }],
        7: [
          { name: "Instinto salvaje", description: "Ventaja en iniciativa; si te sorprenden, puedes actuar si entras en ira antes de hacer otra cosa." },
          { name: "Salto instintivo (opcional)", description: "Al entrar en ira, puedes moverte hasta la mitad de tu velocidad." }
        ],
        8: [{ name: "Mejora de característica", description: "Aumenta características o elige una dote si el DM lo permite." }],
        9: [{ name: "Crítico brutal (1 dado)", description: "Añade un dado de daño de arma a un crítico cuerpo a cuerpo." }],
        10: [{ name: "Rasgo de senda", description: "Obtienes un rasgo de tu Senda primitiva." }],
        11: [{ name: "Ira implacable", description: "Al caer a 0 PG durante la ira, una salvación de CON CD 10 te deja en 1 PG; la CD aumenta 5 hasta descansar." }],
        12: [{ name: "Mejora de característica", description: "Aumenta características o elige una dote si el DM lo permite." }],
        13: [{ name: "Crítico brutal (2 dados)", description: "Añade dos dados de daño de arma a un crítico cuerpo a cuerpo." }],
        14: [{ name: "Rasgo de senda", description: "Obtienes un rasgo de tu Senda primitiva." }],
        15: [{ name: "Ira persistente", description: "Tu ira solo termina antes de tiempo si quedas inconsciente o decides acabarla." }],
        16: [{ name: "Mejora de característica", description: "Aumenta características o elige una dote si el DM lo permite." }],
        17: [{ name: "Crítico brutal (3 dados)", description: "Añade tres dados de daño de arma a un crítico cuerpo a cuerpo." }],
        18: [{ name: "Poder indomable", description: "Si una prueba de Fuerza da menos que tu puntuación de Fuerza, puedes usar esa puntuación." }],
        19: [{ name: "Mejora de característica", description: "Aumenta características o elige una dote si el DM lo permite." }],
        20: [{ name: "Campeón primario", description: "Fuerza y Constitución aumentan 4 (máximo 24); tus usos de Ira son ilimitados." }]
      };
      const BARBARIAN_PATHS = {
        totem: {
          name: "Guerrero tótem",
          features: {
            3: [
              { name: "Buscador de espíritus", description: "Puedes lanzar Sentido de las bestias y Hablar con los animales como rituales." },
              { name: "Espíritu tótem", description: "Elige oso, águila, alce, tigre o lobo. El beneficio se aplica durante la Ira." }
            ],
            6: [{ name: "Aspecto de la bestia", description: "Elige oso, águila, alce, tigre o lobo para obtener un beneficio de exploración." }],
            10: [{ name: "Caminante espiritual", description: "Puedes lanzar Comunión con la naturaleza como ritual." }],
            14: [{ name: "Sintonización totémica", description: "Elige un espíritu tótem para obtener su beneficio durante la Ira." }]
          }
        },
        wildMagic: {
          name: "Magia salvaje",
          features: {
            3: [
              { name: "Conciencia mágica", description: "Como acción, detectas magia a 60 pies hasta el final de tu siguiente turno; usos iguales a tu competencia por descanso largo." },
              { name: "Surge salvaje", description: "Al entrar en Ira, tira 1d100 en la tabla de Magia Salvaje compartida." }
            ],
            6: [{ name: "Reforzar la magia", description: "Como acción, concede 1d3 a ataques y pruebas durante 10 minutos o recupera un espacio de conjuro de nivel 1–3. Usos iguales a tu competencia por descanso largo." }],
            10: [{ name: "Reacción inestable", description: "Al recibir daño o fallar una salvación durante la Ira, usa tu reacción para tirar en la tabla de Magia Salvaje." }],
            14: [{ name: "Sobretensión controlada", description: "Tira dos veces en la tabla de Magia Salvaje y elige el efecto; con dobles, elige cualquiera." }]
          }
        }
      };
      const BARBARIAN_WILD_MAGIC = [
        { min: 1, max: 4, name: "Apoteosis Arcana", type: "Beneficioso", description: "Durante 1 minuto, tus tiradas de daño infligen el máximo posible. Además, tienes ventaja en las tiradas de ataque y tus ataques mágicos ignoran las resistencias al daño de sus objetivos." },
        { min: 5, max: 8, name: "Implosión del Alma", type: "Perjudicial", description: "Recibes 10d10 de daño de fuerza. Puedes realizar una tirada de salvación de Constitución CD 18 para recibir la mitad del daño." },
        { min: 9, max: 12, name: "Reescritura del Destino", type: "Beneficioso", description: "Durante 1 minuto, puedes repetir cualquier tirada de d20 que realices tú o una criatura que puedas ver. Debes aceptar el nuevo resultado. Puedes usar este efecto hasta cinco veces." },
        { min: 13, max: 16, name: "Tormenta de Hechizos", type: "Perjudicial", description: "Se desatan dos conjuros dañinos aleatorios de nivel 5 o inferior. El DM determina cuáles son y dónde aparecen sus áreas de efecto. Pueden afectar a cualquier criatura, incluidos tú y tus aliados." },
        { min: 17, max: 20, name: "Avatar del Caos", type: "Beneficioso", description: "Durante 1 minuto, obtienes resistencia a todo el daño, velocidad de vuelo de 60 pies y tus ataques infligen 2d8 de daño de fuerza adicional. Cuando termina el efecto, quedas tumbado y tu velocidad se reduce a 0 hasta el final de tu siguiente turno." },
        { min: 21, max: 24, name: "Desgarro de la Urdimbre", type: "Perjudicial", description: "Todos los objetos mágicos a 30 pies de ti dejan de funcionar durante 1 minuto. Además, cada criatura en esa área recibe 4d8 de daño de fuerza." },
        { min: 25, max: 28, name: "Milagro Imposible", type: "Beneficioso", description: "Un conjuro de nivel 8 o inferior, elegido por ti, se manifiesta sin necesidad de componentes ni espacios de conjuro. El DM determina si el efecto puede producirse. Su duración máxima es de 1 minuto y no puede generar cambios permanentes." },
        { min: 29, max: 32, name: "Cadena de Catástrofes", type: "Perjudicial", description: "Durante los próximos 3 turnos, al comienzo de cada uno de tus turnos, ocurre un desastre natural en un área de 20 pies a tu alrededor. El DM determina el desastre y sus consecuencias: derrumbes, llamaradas, rayos, inundaciones u otros fenómenos." },
        { min: 33, max: 36, name: "Oleada de Vida", type: "Beneficioso", description: "Todas las criaturas aliadas a 30 pies de ti recuperan todos sus puntos de golpe y terminan una condición negativa que las afecte." },
        { min: 37, max: 40, name: "Eco de la Muerte", type: "Perjudicial", description: "Una criatura hostil que haya muerto recientemente a 60 pies de ti vuelve a la vida con todos sus puntos de golpe. Si no hay ninguna criatura válida, aparece una criatura hostil de poder equivalente. Desaparece o vuelve a morir después de 1 minuto." },
        { min: 41, max: 44, name: "Genio del Momento", type: "Beneficioso", description: "Durante 10 minutos, obtienes competencia y pericia en todas las habilidades y competencia en todas las tiradas de salvación." },
        { min: 45, max: 48, name: "Colapso Mental", type: "Perjudicial", description: "Quedas aturdido durante 1d4 turnos. Cuando termina el efecto, sufres 1 nivel de agotamiento." },
        { min: 49, max: 52, name: "Ascensión Elemental", type: "Beneficioso", description: "Elige entre ácido, frío, fuego, relámpago o trueno. Durante 1 minuto, eres inmune al daño de ese tipo. Además, tus ataques ignoran la resistencia a ese tipo de daño y, contra criaturas que no tengan resistencia ni inmunidad, infligen el doble de daño de ese tipo." },
        { min: 53, max: 56, name: "Santuario del Vacío", type: "Perjudicial", description: "Quedas petrificado durante 1d4 turnos. Mientras dure el efecto, no puedes realizar acciones ni moverte." },
        { min: 57, max: 60, name: "Robo de Milagros", type: "Beneficioso", description: "Elige una criatura que puedas ver. Durante 10 minutos, obtienes una de sus características especiales, rasgos o capacidades, siempre que el DM considere que puedes utilizarla. La criatura pierde temporalmente esa capacidad durante el mismo período." },
        { min: 61, max: 64, name: "Silencio Absoluto", type: "Perjudicial", description: "Todas las criaturas a 30 pies de ti quedan incapacitadas para producir sonidos durante 1 minuto. Tú sufres este efecto durante 10 minutos y no puedes hablar ni utilizar componentes verbales de conjuros." },
        { min: 65, max: 68, name: "Bendición Prohibida", type: "Beneficioso", description: "Elige una de tus características. Su puntuación aumenta en 4, hasta un máximo de 24, durante 24 horas." },
        { min: 69, max: 72, name: "Ruleta del Infinito", type: "Perjudicial", description: "Tira dos veces en esta tabla y aplica ambos resultados. Si obtienes nuevamente este resultado, vuelve a tirar." },
        { min: 73, max: 76, name: "Fortuna Desmedida", type: "Beneficioso", description: "Durante las próximas 24 horas, puedes convertir hasta tres tiradas de d20 tuyas en un 20 natural. Debes decidir hacerlo antes de conocer el resultado de la tirada." },
        { min: 77, max: 80, name: "Maldición de los Mil Rostros", type: "Perjudicial", description: "Tu apariencia cambia radicalmente durante 24 horas. Además, una criatura poderosa que el DM elija conoce tu ubicación y siente un impulso irresistible de perseguirte durante 1 hora." },
        { min: 81, max: 83, name: "Segunda Oportunidad", type: "Beneficioso", description: "Durante los próximos 7 días, si mueres, resucitas inmediatamente en el lugar de tu muerte con todos tus puntos de golpe. Este efecto se consume al activarse." },
        { min: 84, max: 86, name: "Hambre de la Nada", type: "Perjudicial", description: "Durante 1 hora, todos los objetos no mágicos que lleves encima desaparecen. Esto incluye armas, armaduras, dinero, componentes y equipo. Al terminar el efecto, todos reaparecen en tu posesión." },
        { min: 87, max: 89, name: "Favor Divino", type: "Beneficioso", description: "Una fuerza sobrenatural interviene a tu favor. El DM introduce un acontecimiento extraordinariamente beneficioso que te ayuda a resolver un problema importante de la aventura. Su influencia no puede durar más de 24 horas." },
        { min: 90, max: 92, name: "Juicio del Caos", type: "Perjudicial", description: "Una fuerza desconocida te marca como objetivo. Durante las próximas 24 horas, sufres una calamidad elegida por el DM que afecta tanto a ti como a tu entorno." },
        { min: 93, max: 94, name: "Ascensión Absoluta", type: "Beneficioso", description: "Durante 1 minuto, obtienes resistencia a todo el daño, ventaja en las tiradas de ataque, infliges el máximo daño posible y recuperas todos tus puntos de golpe al comienzo de cada uno de tus turnos. Cuando termina el efecto, sufres 2 niveles de agotamiento." },
        { min: 95, max: 96, name: "Punto Cero", type: "Perjudicial", description: "Todo queda congelado durante 1 asalto, excepto tú. Puedes moverte e interactuar con el entorno, pero no puedes dañar ni afectar directamente a otras criaturas durante ese tiempo. Cuando termina el efecto, todas las criaturas y objetos regresan a su estado anterior, salvo el daño que ya hubieran recibido." },
        { min: 97, max: 97, name: "Resurrección Espectral", type: "Beneficioso", description: "Una criatura aliada muerta que puedas nombrar vuelve a la vida con todos sus puntos de golpe. Después de 1 hora, regresa a su estado de muerte original. Si no hay una criatura válida, recuperas todos tus puntos de golpe y obtienes 50 puntos de golpe temporales." },
        { min: 98, max: 98, name: "Desintegración Caótica", type: "Perjudicial", description: "Tu cuerpo comienza a desintegrarse. Recibes 12d10 de daño de fuerza y debes superar una tirada de salvación de Constitución CD 20 o quedar reducido a 0 puntos de golpe." },
        { min: 99, max: 99, name: "Fortaleza Celestial", type: "Beneficioso", description: "Durante 1 minuto, eres inmune a todo el daño y a todas las condiciones. Además, puedes moverte a través de criaturas y objetos como si fueran terreno difícil. Si terminas tu turno dentro de un objeto, apareces en el espacio desocupado más cercano." },
        { min: 100, max: 100, name: "Aniquilación", type: "Perjudicial", description: "Una explosión de energía caótica afecta a todas las criaturas en un radio de 60 pies. Cada una debe superar una tirada de salvación de Destreza CD 20 o recibir 20d10 de daño de fuerza. Si supera la tirada, recibe la mitad del daño." }
      ];
      const DRACONIC_ANCESTRIES = {
        black: { name: "Negro", category: "2014 · color", damageType: "acid", damageLabel: "ácido", breathShape: "line", shapeLabel: "línea de 30 pies" },
        blue: { name: "Azul", category: "2014 · color", damageType: "lightning", damageLabel: "relámpago", breathShape: "line", shapeLabel: "línea de 30 pies" },
        brass: { name: "Latón", category: "2014 · metal", damageType: "fire", damageLabel: "fuego", breathShape: "line", shapeLabel: "línea de 30 pies" },
        bronze: { name: "Bronce", category: "2014 · metal", damageType: "lightning", damageLabel: "relámpago", breathShape: "line", shapeLabel: "línea de 30 pies" },
        copper: { name: "Cobre", category: "2014 · metal", damageType: "acid", damageLabel: "ácido", breathShape: "line", shapeLabel: "línea de 30 pies" },
        gold: { name: "Oro", category: "2014 · metal", damageType: "fire", damageLabel: "fuego", breathShape: "cone", shapeLabel: "cono de 15 pies" },
        green: { name: "Verde", category: "2014 · color", damageType: "poison", damageLabel: "veneno", breathShape: "cone", shapeLabel: "cono de 15 pies" },
        red: { name: "Rojo", category: "2014 · color", damageType: "fire", damageLabel: "fuego", breathShape: "cone", shapeLabel: "cono de 15 pies" },
        silver: { name: "Plata", category: "2014 · metal", damageType: "cold", damageLabel: "frío", breathShape: "cone", shapeLabel: "cono de 15 pies" },
        white: { name: "Blanco", category: "2014 · color", damageType: "cold", damageLabel: "frío", breathShape: "cone", shapeLabel: "cono de 15 pies" },
        garnet: { name: "Granate (original)", category: "Gema original", damageType: "fire", damageLabel: "fuego", breathShape: "cone", shapeLabel: "cono de 15 pies" },
        jade: { name: "Jade (original)", category: "Gema original", damageType: "poison", damageLabel: "veneno", breathShape: "cone", shapeLabel: "cono de 15 pies" },
        obsidian: { name: "Obsidiana (original)", category: "Gema original", damageType: "acid", damageLabel: "ácido", breathShape: "line", shapeLabel: "línea de 30 pies" },
        quartz: { name: "Cuarzo (original)", category: "Gema original", damageType: "thunder", damageLabel: "trueno", breathShape: "line", shapeLabel: "línea de 30 pies" },
        lapis: { name: "Lapislázuli (original)", category: "Gema original", damageType: "cold", damageLabel: "frío", breathShape: "cone", shapeLabel: "cono de 15 pies" }
      };
      const RACES = {
        elfo_alto: {
          name: "Elfo alto", shortName: "Elfo alto", icon: "✧", bonuses: { dex: 2, int: 1 }, speed: 30, darkvision: 60, skillProficiencies: ["Percepción"], racialWeapons: ["Espadas largas", "espadas cortas", "arcos cortos", "arcos largos"],
          trait: "Truco de mago y un idioma adicional.",
          details: "Elfo mediano, 30 pies; suele vivir más de 700 años y habla común y élfico. Rasgos compartidos: visión en la oscuridad 60 pies, competencia en Percepción, ventaja contra el estado hechizado, la magia no puede dormirle y trance de 4 horas. Competencia con espadas largas y cortas, arcos cortos y largos; elige un truco de mago (INT) y un idioma adicional."
        },
        elfo_bosque: {
          name: "Elfo de los bosques", shortName: "Elfo del bosque", icon: "❋", bonuses: { dex: 2, wis: 1 }, speed: 35, darkvision: 60, skillProficiencies: ["Percepción"], racialWeapons: ["Espadas largas", "espadas cortas", "arcos cortos", "arcos largos"],
          trait: "Velocidad 35 pies y ocultarse entre fenómenos naturales.",
          details: "Elfo mediano, 35 pies; suele vivir más de 700 años y habla común y élfico. Rasgos compartidos: visión en la oscuridad 60 pies, competencia en Percepción, ventaja contra el estado hechizado, la magia no puede dormirle y trance de 4 horas. Competencia con espadas largas y cortas, arcos cortos y largos; puede ocultarse con cobertura natural ligera."
        },
        elfo_sombrio: {
          name: "Elfo sombrío (original)", shortName: "Elfo sombrío", icon: "☾", bonuses: { dex: 2, con: 1 }, speed: 30, darkvision: 60, armorClassBonus: 1, skillProficiencies: ["Percepción"],
          trait: "Variante original: +1 a la CA por su temple en la penumbra.",
          details: "Variante original para esta aventura: conserva los rasgos comunes élficos, obtiene +1 Constitución y +1 a la CA. No reproduce las reglas de la subraza drow."
        },
        enano_colinas: {
          name: "Enano de las colinas", shortName: "Enano de las colinas", icon: "⛏", bonuses: { con: 2, wis: 1 }, speed: 25, darkvision: 60, hpPerLevel: 1,
          toolChoice: true, racialWeapons: ["Hachas de batalla", "hachas de mano", "martillos ligeros", "martillos de guerra"], racialGear: ["battleaxe", "handaxe", "lightHammer", "warhammer"],
          trait: "+1 vida máxima por nivel; resistente al veneno.",
          details: "Enano mediano, 25 pies; madura hacia los 50 años, suele vivir unos 350 y tiende a ser legal y bondadoso. La armadura pesada no reduce su velocidad. Visión en la oscuridad 60 pies, ventaja contra veneno y resistencia a su daño. Competencia con armas enanas y una herramienta artesanal; conoce común y enano. Afinidad con la piedra: duplica competencia en Historia sobre piedra."
        },
        enano_montanas: {
          name: "Enano de las montañas", shortName: "Enano de las montañas", icon: "⚒", bonuses: { con: 2, str: 2 }, speed: 25, darkvision: 60, armorProficiencies: ["Armaduras ligeras", "armaduras medias"],
          toolChoice: true, racialWeapons: ["Hachas de batalla", "hachas de mano", "martillos ligeros", "martillos de guerra"], racialGear: ["battleaxe", "handaxe", "lightHammer", "warhammer"],
          trait: "Fuerza marcial y competencia con armadura ligera y media.",
          details: "Enano mediano, 25 pies; madura hacia los 50 años, suele vivir unos 350 y tiende a ser legal y bondadoso. La armadura pesada no reduce su velocidad. Visión en la oscuridad 60 pies, ventaja contra veneno y resistencia a su daño. Competencia con armas enanas y una herramienta artesanal; conoce común y enano. Afinidad con la piedra: duplica competencia en Historia sobre piedra."
        },
        draconido: { name: "Dracónido", shortName: "Dracónido", icon: "♨", bonuses: { str: 2, cha: 1 }, darkvision: 0, draconicAncestry: true, trait: "Elige una ascendencia para determinar el aliento y la resistencia." }
      };
      const GEAR_ITEMS = {
        club: { name: "Garrote", type: "weapon", category: "simple", proficiencyNames: ["Garrotes"], hands: 1, die: 4, properties: ["light"], priceGp: 0.1 },
        dagger: { name: "Daga", type: "weapon", category: "simple", proficiencyNames: ["Dagas"], hands: 1, die: 4, properties: ["finesse", "light"], priceGp: 2 },
        staff: { name: "Bastón", type: "weapon", category: "simple", proficiencyNames: ["bastones"], hands: 1, die: 6, versatileDie: 8, priceGp: 0.2 },
        longsword: { name: "Espada larga", type: "weapon", category: "martial", proficiencyNames: ["espadas largas"], hands: 1, die: 8, versatileDie: 10, priceGp: 15 },
        shortsword: { name: "Espada corta", type: "weapon", category: "martial", proficiencyNames: ["espadas cortas"], hands: 1, die: 6, properties: ["finesse"], priceGp: 10 },
        rapier: { name: "Estoque", type: "weapon", category: "martial", proficiencyNames: ["estoques"], hands: 1, die: 8, properties: ["finesse"], priceGp: 25 },
        mace: { name: "Maza", type: "weapon", category: "simple", proficiencyNames: ["mazas"], hands: 1, die: 6, priceGp: 5 },
        battleaxe: { name: "Hacha de batalla", type: "weapon", category: "martial", proficiencyNames: ["hachas de batalla"], hands: 1, die: 8, versatileDie: 10, priceGp: 10 },
        handaxe: { name: "Hacha de mano", type: "weapon", category: "simple", proficiencyNames: ["hachas de mano"], hands: 1, die: 6, priceGp: 5 },
        lightHammer: { name: "Martillo ligero", type: "weapon", category: "simple", proficiencyNames: ["martillos ligeros"], hands: 1, die: 4, priceGp: 2 },
        warhammer: { name: "Martillo de guerra", type: "weapon", category: "martial", proficiencyNames: ["martillos de guerra"], hands: 1, die: 8, versatileDie: 10, priceGp: 15 },
        sickle: { name: "Hoz", type: "weapon", category: "simple", proficiencyNames: ["hoces"], hands: 1, die: 4, properties: ["light"], priceGp: 1 },
        spear: { name: "Lanza", type: "weapon", category: "simple", proficiencyNames: ["lanzas"], hands: 1, die: 6, versatileDie: 8, priceGp: 1 },
        greatsword: { name: "Mandoble", type: "weapon", category: "martial", proficiencyNames: ["mandobles"], hands: 2, die: 6, diceCount: 2, priceGp: 50 },
        greataxe: { name: "Hacha a dos manos", type: "weapon", category: "martial", proficiencyNames: ["hachas a dos manos"], hands: 2, die: 12, priceGp: 30 },
        longbow: { name: "Arco largo", type: "weapon", category: "martial", proficiencyNames: ["arcos largos"], hands: 2, die: 8, range: 30, longRange: 120, ammunition: "arrows", properties: ["ranged"], priceGp: 50 },
        shortbow: { name: "Arco corto", type: "weapon", category: "simple", proficiencyNames: ["arcos cortos"], hands: 2, die: 6, range: 16, longRange: 64, ammunition: "arrows", properties: ["ranged"], priceGp: 25 },
        scimitar: { name: "Cimitarra", type: "weapon", category: "martial", proficiencyNames: ["cimitarras"], hands: 1, die: 6, properties: ["finesse", "light"], priceGp: 25 },
        crossbow: { name: "Ballesta ligera", type: "weapon", category: "simple", proficiencyNames: ["ballestas ligeras"], hands: 2, die: 8, range: 16, longRange: 64, ammunition: "bolts", properties: ["ranged"], priceGp: 25 },
        shield: { name: "Escudo", type: "shield", hands: 1, metalArmor: true, priceGp: 10 },
        torch: { name: "Antorcha", type: "light", hands: 1, priceGp: 0.01 },
        paddedArmor: { name: "Acolchada", type: "armor", armorName: "Acolchada", armorCategory: "Ligera", metalArmor: false, priceGp: 5 },
        leatherArmor: { name: "Cuero", type: "armor", armorName: "Cuero", armorCategory: "Ligera", metalArmor: false, priceGp: 10 },
        studdedLeather: { name: "Cuero tachonado", type: "armor", armorName: "Cuero tachonado", armorCategory: "Ligera", metalArmor: false, priceGp: 45 },
        hideArmor: { name: "Pieles", type: "armor", armorName: "Pieles", armorCategory: "Media", metalArmor: false, priceGp: 10 },
        chainShirt: { name: "Camisa de malla", type: "armor", armorName: "Camisa de malla", armorCategory: "Media", metalArmor: true, priceGp: 50 },
        scaleMail: { name: "Cota de escamas", type: "armor", armorName: "Cota de escamas", armorCategory: "Media", metalArmor: true, priceGp: 50 },
        breastplate: { name: "Peto", type: "armor", armorName: "Peto", armorCategory: "Media", metalArmor: true, priceGp: 400 },
        halfPlate: { name: "Semiplacas", type: "armor", armorName: "Semiplacas", armorCategory: "Media", metalArmor: true, priceGp: 750 },
        ringMail: { name: "Armadura de anillas", type: "armor", armorName: "Armadura de anillas", armorCategory: "Pesada", metalArmor: true, priceGp: 30 },
        chainMail: { name: "Cota de malla", type: "armor", armorName: "Cota de malla", armorCategory: "Pesada", metalArmor: true, priceGp: 75 },
        splintArmor: { name: "Armadura de bandas", type: "armor", armorName: "Armadura de bandas", armorCategory: "Pesada", metalArmor: true, priceGp: 200 },
        plateArmor: { name: "Armadura de placas", type: "armor", armorName: "Armadura de placas", armorCategory: "Pesada", metalArmor: true, priceGp: 1500 },
        arrows: { name: "20 flechas", type: "ammunition", ammunition: "arrows", amount: 20, priceGp: 1 },
        bolts: { name: "20 virotes", type: "ammunition", ammunition: "bolts", amount: 20, priceGp: 1 },
        healingPotion: { name: "Poción de curación", type: "potion", priceGp: 50 }
      };
      const MERCHANT_DIALOGUES = [
        "Pasa, pasa. Todo es legítimo... desde que llegó a mi puesto.",
        "¿Buscas algo útil o solo quieres admirar mis precios?",
        "No hago preguntas. Es más barato así para los dos.",
        "Las armas no muerden. Bueno, la última sí, pero ya la vendí.",
        "Compra con calma. La mazmorra no se va a ninguna parte.",
        "Si sobrevives, vuelves. Si no, el cambio exacto me lo quedo."
      ];
      const STARTING_GEAR = {
        mago: { armor: "Túnica", weapons: ["staff", "dagger"], primary: "staff", backup: "dagger" },
        paladin: { armor: "Cota de malla", weapons: ["longsword", "mace"], primary: "longsword", backup: "mace", shield: true },
        hechicero: { armor: "Ropa de viaje", weapons: ["dagger", "staff"], primary: "dagger", backup: "dagger" },
        brujo: { armor: "Cuero", weapons: ["dagger", "sickle"], primary: "dagger", backup: "sickle" },
        guerrero: { armor: "Cota de malla", weapons: ["longsword", "battleaxe"], primary: "longsword", backup: "battleaxe", shield: true },
        picaro: { armor: "Cuero", weapons: ["rapier", "dagger"], primary: "rapier", backup: "dagger" },
        explorador: { armor: "Cuero tachonado", weapons: ["longbow", "shortsword"], primary: "longbow", backup: "shortsword" },
        artificer: { armor: "Cuero", weapons: ["crossbow", "dagger"], primary: "crossbow", backup: "dagger" },
        barbaro: { armor: "Pieles", weapons: ["greataxe", "battleaxe"], primary: "greataxe", backup: "battleaxe" },
        druida: { armor: "Cuero endurecido", weapons: ["staff", "sickle", "club"], primary: "staff", backup: "sickle" },
        bardo: { armor: "Cuero", weapons: ["rapier", "dagger"], primary: "rapier", backup: "dagger" },
        monje: { armor: "Ropa de viaje", weapons: ["staff", "shortsword"], primary: "staff", backup: "shortsword" },
        clerigo: { armor: "Cota de escamas", weapons: ["mace", "staff"], primary: "mace", backup: "staff", shield: true }
      };
      const PROFICIENCY_BONUS_BY_LEVEL = level => Math.min(6, 2 + Math.floor((level - 1) / 4));
      const ABILITIES = [
        { id: "str", label: "FUE" }, { id: "dex", label: "DES" }, { id: "con", label: "CON" },
        { id: "int", label: "INT" }, { id: "wis", label: "SAB" }, { id: "cha", label: "CAR" }
      ];
      const SKILLS = [
        { name: "Atletismo", ability: "str", description: "Escalar, saltar, nadar y realizar esfuerzos físicos." },
        { name: "Acrobacias", ability: "dex", description: "Mantener el equilibrio, realizar maniobras acrobáticas y evitar caídas." },
        { name: "Juego de manos", ability: "dex", description: "Robar objetos, realizar trucos manuales y manipular objetos con precisión." },
        { name: "Sigilo", ability: "dex", description: "Esconderse, moverse silenciosamente y evitar ser detectado." },
        { name: "Arcanos", ability: "int", description: "Conocimiento sobre magia, objetos mágicos, símbolos arcanos y planos de existencia." },
        { name: "Historia", ability: "int", description: "Conocimiento sobre acontecimientos históricos, civilizaciones, guerras y personajes importantes." },
        { name: "Investigación", ability: "int", description: "Buscar pistas, deducir información y relacionar evidencias." },
        { name: "Naturaleza", ability: "int", description: "Conocimiento sobre el terreno, plantas, animales, clima y fenómenos naturales." },
        { name: "Religión", ability: "int", description: "Conocimiento sobre deidades, ritos, oraciones, símbolos sagrados y cultos." },
        { name: "Trato con animales", ability: "wis", description: "Calmar animales, comprender sus intenciones y controlar monturas." },
        { name: "Perspicacia", ability: "wis", description: "Reconocer mentiras, interpretar comportamientos y comprender intenciones." },
        { name: "Medicina", ability: "wis", description: "Estabilizar criaturas moribundas y diagnosticar enfermedades." },
        { name: "Percepción", ability: "wis", description: "Detectar presencias, sonidos, movimientos y detalles del entorno." },
        { name: "Supervivencia", ability: "wis", description: "Seguir rastros, orientarse, encontrar alimentos y sobrevivir en la naturaleza." },
        { name: "Engaño", ability: "cha", description: "Mentir, disfrazar la verdad y engañar a otros." },
        { name: "Intimidación", ability: "cha", description: "Influir mediante amenazas, presión o comportamientos agresivos." },
        { name: "Interpretación", ability: "cha", description: "Entretener mediante música, actuación, danza u otras expresiones artísticas." },
        { name: "Persuasión", ability: "cha", description: "Convencer, negociar, influir y establecer acuerdos mediante la comunicación." }
      ];
      const SAVING_THROWS = [
        { ability: "str", name: "Fuerza", description: "Resistir fuerzas físicas que intentan desplazarte, derribarte o inmovilizarte." },
        { ability: "dex", name: "Destreza", description: "Evitar explosiones, trampas, ataques de área y peligros con reflejos." },
        { ability: "con", name: "Constitución", description: "Resistir venenos, enfermedades, agotamiento y efectos que afectan al cuerpo." },
        { ability: "int", name: "Inteligencia", description: "Resistir efectos que atacan la mente, los recuerdos o el razonamiento." },
        { ability: "wis", name: "Sabiduría", description: "Resistir encantamientos, ilusiones y efectos que alteran la voluntad o percepción." },
        { ability: "cha", name: "Carisma", description: "Resistir efectos que alteran tu identidad o esencia, o intentan expulsarte de un plano." }
      ];
      const ABILITY_LABELS = Object.fromEntries(ABILITIES.map(({ id, label }) => [id, label]));
      const SPELLS = {
        moonNeedle: { name: "Aguja de luna", die: 8, radius: 0, range: 4, stat: "int", description: "Proyectil mágico a un objetivo. Alcance: 4 casillas (20 pies)." },
        emberPulse: { name: "Pulso de ascuas", die: 6, radius: 1, range: 4, stat: "int", description: "Explosión centrada en el objetivo: 3×3 casillas, 15×15 pies. Alcance: 4 casillas." },
        mistNeedle: { name: "Aguja de rocío", die: 8, radius: 0, range: 4, stat: "wis", description: "Dardo de agua concentrada contra un enemigo. Alcance: 4 casillas (20 pies)." },
        briarRing: { name: "Anillo de zarzas", die: 6, radius: 1, range: 3, stat: "wis", description: "Zarzas en un área de 3×3 casillas (15×15 pies). Alcance: 3 casillas." },
        stoneHymn: { name: "Himno de piedra", die: 8, radius: 0, range: 3, stat: "wis", description: "Vibración protectora que golpea a un enemigo. Alcance: 3 casillas (15 pies)." },
        echoWave: { name: "Onda de ecos", die: 6, radius: 1, range: 3, stat: "cha", description: "Estallido sonoro en 3×3 casillas (15×15 pies). Alcance: 3 casillas." },
        gearBurst: { name: "Descarga de engranajes", die: 6, radius: 1, range: 4, stat: "int", description: "Chispas en un área de 3×3 casillas (15×15 pies). Alcance: 4 casillas." },
        fireBolt: { name: "Rayo de fuego", level: 0, source: "SRD 5.1", die: 10, range: 24, stat: "int", statByClass: { hechicero: "cha" }, damageType: "fire", damageLabel: "fuego", description: "Truco: ataque de conjuro a distancia, 1d10 de fuego." },
        rayOfFrost: { name: "Rayo de escarcha", level: 0, source: "SRD 5.1", die: 8, range: 12, stat: "int", damageType: "cold", damageLabel: "frío", description: "Truco: ataque de conjuro a distancia, 1d8 de frío." },
        shockingGrasp: { name: "Toque electrizante", level: 0, source: "SRD 5.1", die: 8, range: 1, stat: "cha", statByClass: { mago: "int" }, damageType: "lightning", damageLabel: "relámpago", description: "Truco: ataque de conjuro cuerpo a cuerpo, 1d8 de relámpago." },
        eldritchBlast: { name: "Descarga sobrenatural", level: 0, source: "SRD 5.1", die: 10, range: 24, stat: "cha", damageType: "force", damageLabel: "fuerza", description: "Truco: ataque de conjuro a distancia, 1d10 de fuerza." },
        chillTouch: { name: "Toque gélido", level: 0, source: "SRD 5.1", die: 8, range: 24, stat: "cha", statByClass: { mago: "int" }, damageType: "necrotic", damageLabel: "necrótico", description: "Truco: ataque de conjuro a distancia, 1d8 necrótico." },
        viciousMockery: { name: "Burla dañina", level: 0, source: "SRD 5.1", die: 4, range: 12, stat: "cha", damageType: "psychic", damageLabel: "psíquico", attackType: "save", saveAbility: "wis", attackPenalty: true, description: "Daño psíquico leve y desventaja en el próximo ataque del objetivo si falla su salvación." },
        minorIllusion: { name: "Ilusión menor", level: 0, effect: "distraction", range: 6, stat: "cha", saveAbility: "wis", description: "Un señuelo breve distrae a una criatura cercana." },
        trueStrike: { name: "Impacto certero", level: 0, effect: "trueStrike", range: 12, stat: "cha", description: "Enfocas tu siguiente ataque contra una criatura para golpear con ventaja." },
        dancingLights: { name: "Luces danzantes", level: 0, effect: "light", targetRequired: false, description: "Luces flotantes iluminan las casillas oscuras cercanas." },
        light: { name: "Luz", level: 0, effect: "light", targetRequired: false, description: "Una luz mágica revela las salas oscuras de la mazmorra." },
        mageHand: { name: "Mano de mago", level: 0, effect: "mageHand", targetRequired: false, range: 4, description: "Una mano espectral activa a distancia un cofre cercano." },
        message: { name: "Mensaje", level: 0, effect: "distraction", range: 12, stat: "cha", saveAbility: "wis", description: "Un susurro mágico distrae a una criatura cercana." },
        prestidigitation: { name: "Prestidigitación", level: 0, effect: "distraction", range: 6, stat: "cha", saveAbility: "wis", description: "Un efecto sensorial menor desvía por un instante la atención de una criatura." },
        mending: { name: "Reparar", level: 0, effect: "contextual", targetRequired: false, description: "Repara un objeto roto; no tiene uso si no hay equipo dañado." },
        sacredFlame: { name: "Llama sagrada", level: 0, source: "SRD 5.1", die: 8, range: 12, stat: "wis", damageType: "radiant", damageLabel: "radiante", attackType: "save", saveAbility: "dex", description: "Truco: el objetivo resiste con una salvación de DES; sufre 1d8 radiante si falla." },
        produceFlame: { name: "Producir llama", level: 0, source: "SRD 5.1", die: 8, range: 6, stat: "wis", damageType: "fire", damageLabel: "fuego", description: "Truco: ataque de conjuro a distancia, 1d8 de fuego." },
        shillelagh: { name: "Shillelagh", level: 0, source: "SRD 5.1", effect: "shillelagh", actionType: "bonus", duration: 10, description: "Truco: acción adicional; durante 1 minuto, tu garrote o bastón usa tu característica mágica para atacar e inflige 1d8 de daño." },
        magicMissile: { name: "Proyectil mágico", level: 1, source: "SRD 5.1", die: 4, diceCount: 3, flatDamage: 3, range: 24, stat: "int", statByClass: { hechicero: "cha" }, damageType: "force", damageLabel: "fuerza", autoHit: true, description: "Nivel 1: impacta automáticamente; 3d4 + 3 de fuerza." },
        burningHands: { name: "Manos ardientes", level: 1, source: "SRD 5.1", die: 6, diceCount: 3, radius: 1, range: 3, stat: "int", statByClass: { hechicero: "cha" }, damageType: "fire", damageLabel: "fuego", attackType: "save", saveAbility: "dex", halfOnSave: true, shape: "cone", description: "Nivel 1: cono de 15 pies (3 casillas de largo, hasta 3 de ancho); salvación de DES, mitad de daño al resistir." },
        thunderwave: { name: "Onda atronadora", level: 1, source: "SRD 5.1", die: 8, diceCount: 2, upcast: true, radius: 1, range: 3, stat: "int", statByClass: { hechicero: "cha", druida: "wis", bardo: "cha" }, damageType: "thunder", damageLabel: "trueno", attackType: "save", saveAbility: "con", halfOnSave: true, shape: "cube", description: "Nivel 1: cubo de 15 pies (3×3 casillas en el plano); salvación de CON, mitad de daño al resistir." },
        witchBolt: { name: "Rayo embrujado", level: 1, source: "SRD 5.1", die: 12, range: 6, stat: "cha", statByClass: { mago: "int" }, damageType: "lightning", damageLabel: "relámpago", description: "Nivel 1: ataque de conjuro a distancia, 1d12 de relámpago." },
        guidingBolt: { name: "Saeta guiadora", level: 1, source: "SRD 5.1", die: 6, diceCount: 4, range: 24, stat: "wis", damageType: "radiant", damageLabel: "radiante", description: "Nivel 1: ataque de conjuro a distancia, 4d6 radiante." },
        cureWounds: { name: "Curar heridas", level: 1, source: "SRD 5.1", die: 8, upcast: true, effect: "heal", range: 1, stat: "wis", statByClass: { bardo: "cha", paladin: "cha", artificer: "int" }, description: "Nivel 1: restaura 1d8 + modificador de característica." },
        healingWord: { name: "Palabra de curación", level: 1, source: "SRD 5.1", die: 4, upcast: true, effect: "heal", actionType: "bonus", range: 12, stat: "wis", statByClass: { bardo: "cha" }, description: "Nivel 1: acción adicional; restaura 1d4 + modificador de característica." },
        thunderousSmite: { name: "Castigo atronador", level: 1, source: "SRD 5.1", die: 6, diceCount: 2, range: 1, stat: "cha", damageType: "thunder", damageLabel: "trueno", description: "Nivel 1: ataque de conjuro simplificado, 2d6 de trueno." },
        huntersMark: { name: "Marca del cazador", level: 1, source: "SRD 5.1", effect: "mark", range: 18, stat: "wis", damageType: "weapon", damageLabel: "arma", description: "Nivel 1: marca al enemigo; tus ataques con arma le causan 1d6 adicional." },
        featherFall: { name: "Caída de pluma", level: 1, effect: "featherFall", targetRequired: false, description: "Te protege de la siguiente trampa que active la mazmorra." },
        detectMagic: { name: "Detectar magia", level: 1, effect: "detectMagic", targetRequired: false, description: "Revela las trampas ocultas en las casillas cercanas." },
        disguiseSelf: { name: "Disfrazarse", level: 1, effect: "disguise", targetRequired: false, description: "Oculta tu identidad y te permite entrar en sigilo." },
        sleep: { name: "Dormir", level: 1, effect: "control", range: 12, stat: "cha", saveAbility: "wis", condition: "skipTurn", description: "Una criatura que falle su salvación pierde su próximo turno." },
        animalFriendship: { name: "Encantar animal", level: 1, effect: "animalOnly", range: 12, stat: "cha", saveAbility: "wis", description: "Solo afecta a bestias; no hay bestias en este encuentro." },
        comprehendLanguages: { name: "Entender idiomas", level: 1, effect: "contextual", targetRequired: false, description: "Permite leer idiomas desconocidos; no hay textos ilegibles en esta escena." },
        faerieFire: { name: "Fuego feérico", level: 1, effect: "mark", range: 12, stat: "cha", description: "Resalta a una criatura y facilita tus ataques contra ella." },
        speakWithAnimals: { name: "Hablar con los animales", level: 1, effect: "animalOnly", range: 12, description: "Solo permite hablar con bestias; no hay bestias en este encuentro." },
        charmPerson: { name: "Hechizar persona", level: 1, effect: "control", range: 12, stat: "cha", saveAbility: "wis", condition: "skipTurn", description: "Una criatura humanoide que falle su salvación pierde su próximo turno." },
        heroism: { name: "Heroísmo", level: 1, effect: "heroism", targetRequired: false, stat: "cha", description: "Ganas una reserva temporal de puntos de golpe." },
        identify: { name: "Identificar", level: 1, effect: "identify", range: 12, description: "Revela los puntos de golpe y la defensa de una criatura cercana." },
        silentImage: { name: "Imagen silenciosa", level: 1, effect: "control", range: 12, stat: "cha", saveAbility: "wis", condition: "skipTurn", description: "Un señuelo ilusorio puede hacer que una criatura pierda su próximo turno." },
        command: { name: "Orden imperiosa", level: 1, effect: "control", range: 6, stat: "cha", saveAbility: "wis", condition: "skipTurn", description: "Una orden breve detiene a una criatura que falle su salvación." },
        bane: { name: "Perdición", level: 1, effect: "attackPenalty", range: 12, stat: "cha", saveAbility: "cha", description: "Debilita el próximo ataque de una criatura que falle su salvación." },
        tashaLaughter: { name: "Risa horrible de Tasha", level: 1, effect: "control", range: 12, stat: "cha", saveAbility: "wis", condition: "skipTurn", description: "Una criatura que falle su salvación queda incapacitada durante su próximo turno." },
        colorSpray: { name: "Rociada de color", level: 1, effect: "control", range: 6, stat: "cha", saveAbility: "con", condition: "skipTurn", description: "Un destello puede cegar a una criatura y hacerle perder su próximo turno." },
        unseenServant: { name: "Sirviente invisible", level: 1, effect: "distraction", range: 6, stat: "cha", saveAbility: "wis", description: "Un sirviente invisible distrae a una criatura cercana." },
        illusoryScript: { name: "Texto ilusorio", level: 1, effect: "contextual", targetRequired: false, description: "Protege un texto mágico; no hay escritos apropiados en esta escena." },
        longstrider: { name: "Zancada prodigiosa", level: 1, effect: "longstrider", targetRequired: false, description: "Aumenta tu movimiento durante el próximo combate." }
      };
      const BARD_CANTRIPS_BY_LEVEL = [0, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4];
      const BARD_KNOWN_SPELLS_BY_LEVEL = [0, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 15, 16, 16, 18, 19, 19, 20, 22, 22];
      const BARD_SLOTS_BY_LEVEL = [
        [],
        [2],
        [3],
        [4, 2],
        [4, 3],
        [4, 3, 2],
        [4, 3, 3],
        [4, 3, 3, 1],
        [4, 3, 3, 2],
        [4, 3, 3, 3, 1],
        [4, 3, 3, 3, 2],
        [4, 3, 3, 3, 2, 1],
        [4, 3, 3, 3, 2, 1],
        [4, 3, 3, 3, 2, 1, 1],
        [4, 3, 3, 3, 2, 1, 1],
        [4, 3, 3, 3, 2, 1, 1, 1],
        [4, 3, 3, 3, 2, 1, 1, 1],
        [4, 3, 3, 3, 2, 1, 1, 1, 1],
        [4, 3, 3, 3, 3, 1, 1, 1, 1],
        [4, 3, 3, 3, 3, 2, 1, 1, 1],
        [4, 3, 3, 3, 3, 2, 2, 1, 1]
      ];
      const CLASS_SPELLS = {
        mago: ["moonNeedle", "emberPulse", "fireBolt", "rayOfFrost", "shockingGrasp", "chillTouch", "magicMissile", "burningHands", "witchBolt"],
        hechicero: ["moonNeedle", "emberPulse", "fireBolt", "shockingGrasp", "chillTouch", "magicMissile", "thunderwave", "witchBolt"],
        brujo: ["moonNeedle", "emberPulse", "eldritchBlast", "chillTouch", "witchBolt"],
        paladin: ["stoneHymn", "cureWounds", "thunderousSmite"],
        explorador: ["mistNeedle", "briarRing", "huntersMark", "cureWounds"],
        artificer: ["moonNeedle", "gearBurst", "fireBolt", "magicMissile", "cureWounds"],
        druida: ["mistNeedle", "briarRing", "produceFlame", "shillelagh", "cureWounds", "thunderwave"],
        bardo: [
          "viciousMockery", "minorIllusion", "trueStrike", "dancingLights", "light", "mageHand", "message", "prestidigitation", "mending",
          "featherFall", "cureWounds", "detectMagic", "disguiseSelf", "sleep", "animalFriendship", "comprehendLanguages", "faerieFire",
          "speakWithAnimals", "charmPerson", "heroism", "identify", "silentImage", "thunderwave", "command", "healingWord", "bane",
          "tashaLaughter", "colorSpray", "unseenServant", "illusoryScript", "longstrider"
        ],
        clerigo: ["stoneHymn", "echoWave", "sacredFlame", "guidingBolt", "cureWounds", "healingWord"]
      };
      const SPELLCASTING_ABILITIES = {
        mago: "int", paladin: "cha", hechicero: "cha", brujo: "cha", explorador: "wis",
        artificer: "int", druida: "wis", bardo: "cha", clerigo: "wis"
      };
      const WILD_SHAPES = {
        zorro: { name: "Zorro de las ruinas", icon: "🦊", hp: 9, armorClass: 13, strength: 12, die: 6, description: "Ágil: CA 13 y golpe d6." },
        tejon: { name: "Tejón de raíz", icon: "🦡", hp: 14, armorClass: 10, strength: 13, die: 8, description: "Resistente: CA 10, 14 puntos de forma y golpe d8." },
        lobo: { name: "Lobo de niebla", icon: "🐺", hp: 12, armorClass: 13, strength: 15, die: 8, description: "Cazador: CA 13 y golpe d8." }
      };
      let selectedClassId = null;
      let selectedRogueArchetypeId = "";
      let selectedRogueExpertise = new Set();
      let selectedBarbarianPathId = "";
      let selectedBarbarianTotem = "bear";
      let selectedRaceId = null;
      let selectedSkillProficiencies = new Set();
      let characterAttributes = null;
      let rolledAttributeValues = [];
      let attributeAssignments = {};
      let selectedPreparedSpells = new Set();
      let selectedCantrips = new Set();
      let playerState = null;
      let enemies = new Map();
      let activeEnemy = null;
      let combatState = null;
      let encounterRewards = { xp: 0, gold: 0, levels: [] };
      let gameStarted = false;
      let gameOver = false;
      let fireUsed = false;
      let merchantRoomId = null;
      let merchantStock = [];
      let merchantDialogue = "";
      let treasureRoomId = null;
      let treasureClaimed = false;
      let currentSeed = "";
      let playerPosition = { x: 0, y: 0 };
      const triggeredTraps = new Set();
      const knownTraps = new Set();
      const trapDifficulties = new Map();
      let toastTimer;
      let diceBox = null;
      let activeDicePresentation = null;
      const dicePresentationQueue = [];
      const gameDiceDialog = document.getElementById("game-dice-dialog");
      const gameDiceStage = document.getElementById("game-dice-stage");
      const gameDiceTitle = document.getElementById("game-dice-title");
      const gameDiceTotal = document.getElementById("game-dice-total");
      const gameDiceOutcome = document.getElementById("game-dice-outcome");
      const gameDiceClose = document.getElementById("game-dice-close");
      const combatVictoryDialog = document.getElementById("combat-victory-dialog");
      const combatVictoryTitle = document.getElementById("combat-victory-title");
      const combatVictorySummary = document.getElementById("combat-victory-summary");
      const combatVictoryRewards = document.getElementById("combat-victory-rewards");
      const combatVictoryClose = document.getElementById("combat-victory-close");
      const initiativeTracker = document.getElementById("initiativeTracker");
      const initiativeTrackerHeader = document.getElementById("initiativeTrackerHeader");
      const initiativeTrackerBody = document.getElementById("initiativeTrackerBody");
      const initiativeTrackerToggle = document.getElementById("initiativeTrackerToggle");
      const initiativeTrackerStatus = document.getElementById("initiativeTrackerStatus");
      const pendingDicePresentations = [];
      let initiativeTrackerDrag = null;
      let diceResultReady = false;
      let pendingToastMessage = "";
      let pendingVictoryAnnouncement = null;

      function hashSeed(text) {
        let hash = 2166136261;
        for (let i = 0; i < text.length; i++) {
          hash ^= text.charCodeAt(i);
          hash = Math.imul(hash, 16777619);
        }
        return hash >>> 0;
      }

      function randomFrom(seed) {
        let state = seed || 1;
        return () => {
          state = (state + 0x6D2B79F5) | 0;
          let t = state;
          t = Math.imul(t ^ (t >>> 15), t | 1);
          t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }

      function rollDie(sides) {
        return 1 + Math.floor(Math.random() * sides);
      }

      function diceRollText(label, sides, rolls, modifier = 0) {
        const total = rolls.reduce((sum, roll) => sum + roll, 0) + modifier;
        const bonus = modifier ? ` ${modifier > 0 ? "+" : "−"} ${Math.abs(modifier)}` : "";
        const diceText = rolls.length === 1
          ? `d${sides} (${rolls[0]})`
          : `${rolls.length}d${sides} (${rolls.join(" + ")})`;
        return `${label}: ${diceText}${bonus} = ${total}`;
      }

      function renderDiceOutcome() {
        const outcome = activeDicePresentation ? activeDicePresentation.outcome : "";
        gameDiceOutcome.textContent = outcome;
        gameDiceOutcome.hidden = !outcome || !diceResultReady;
      }

      function showNextDicePresentation() {
        if (activeDicePresentation) return;
        if (!dicePresentationQueue.length) {
          if (pendingVictoryAnnouncement) {
            const announcement = pendingVictoryAnnouncement;
            pendingVictoryAnnouncement = null;
            showCombatVictoryAnnouncement(announcement);
          }
          if (pendingToastMessage) {
            const message = pendingToastMessage;
            pendingToastMessage = "";
            showToast(message);
          }
          return;
        }
        activeDicePresentation = dicePresentationQueue.shift();

        if (typeof DICE === "undefined") {
          activeDicePresentation = null;
          diceResultReady = false;
          window.setTimeout(showNextDicePresentation, 0);
          return;
        }

        const presentation = activeDicePresentation;
        gameDiceTitle.textContent = presentation.label;
        gameDiceTotal.textContent = "El dado está rodando...";
        diceResultReady = false;
        renderDiceOutcome();
        gameDiceClose.hidden = true;
        gameDiceDialog.showModal();

        try {
          if (!diceBox) diceBox = new DICE.dice_box(gameDiceStage);
          else diceBox.reinit(gameDiceStage);
          diceBox.setDice(`${presentation.rolls.length}d${presentation.sides}`);
          diceBox.start_throw(
            () => presentation.rolls,
            () => {
              gameDiceTotal.textContent = presentation.text;
              diceResultReady = true;
              renderDiceOutcome();
              gameDiceClose.hidden = false;
              gameDiceClose.focus();
            }
          );
        } catch (error) {
          gameDiceTotal.textContent = presentation.text;
          diceResultReady = true;
          renderDiceOutcome();
          gameDiceClose.hidden = false;
          gameDiceClose.focus();
        }
      }

      function showDicePool(label, sides, rolls, modifier = 0) {
        const total = rolls.reduce((sum, roll) => sum + roll, 0) + modifier;
        const text = diceRollText(label, sides, rolls, modifier);
        document.getElementById("diceResult").textContent = text;
        const presentation = { label, sides, rolls: [...rolls], text, outcome: "" };
        dicePresentationQueue.push(presentation);
        pendingDicePresentations.push(presentation);
        showNextDicePresentation();
        return total;
      }

      function showDiceRoll(label, sides, value, modifier = 0, rolls = [value], keptDie = "mayor") {
        if (rolls.length === 1) return showDicePool(label, sides, rolls, modifier);
        const total = value + modifier;
        const bonus = modifier ? ` ${modifier > 0 ? "+" : "−"} ${Math.abs(modifier)}` : "";
        const text = `${label}: ${rolls.length}d${sides} (${rolls.join(" + ")}) → se conserva el ${keptDie} (${value})${bonus} = ${total}`;
        document.getElementById("diceResult").textContent = text;
        const presentation = { label, sides, rolls: [...rolls], text, outcome: "" };
        dicePresentationQueue.push(presentation);
        pendingDicePresentations.push(presentation);
        showNextDicePresentation();
        return total;
      }

      function rollDicePool(label, count, sides, modifier = 0) {
        const rolls = Array.from({ length: count }, () => rollDie(sides));
        return { rolls, total: showDicePool(label, sides, rolls, modifier) };
      }

      gameDiceClose.addEventListener("click", () => gameDiceDialog.close());
      gameDiceDialog.addEventListener("cancel", event => {
        if (gameDiceClose.hidden) event.preventDefault();
      });
      gameDiceDialog.addEventListener("close", () => {
        activeDicePresentation = null;
        diceResultReady = false;
        renderDiceOutcome();
        window.setTimeout(showNextDicePresentation, 0);
      });

      function abilityModifier(score) {
        return Math.floor((score - 10) / 2);
      }

      function formatModifier(value) {
        return `${value >= 0 ? "+" : "−"}${Math.abs(value)}`;
      }

      function averageHitDie(sides) {
        return Math.floor(sides / 2) + 1;
      }

      function startingHitPoints(classId, attributes, race) {
        return Math.max(1, CLASSES[classId].hitDie + abilityModifier(attributes.con) + (race.hpPerLevel || 0));
      }

      function updateHitPointMethodDescription() {
        if (!selectedClassId) {
          document.getElementById("hitPointMethodDescription").textContent = "Elige una clase para ver los puntos de golpe.";
          return;
        }
        if (!selectedRaceId) {
          document.getElementById("hitPointMethodDescription").textContent = "Elige una raza para ver los puntos de golpe.";
          return;
        }
        const profile = CLASSES[selectedClassId];
        const race = RACES[selectedRaceId];
        const constitutionModifier = abilityModifier(getAttributes().con);
        const racialBonus = race.hpPerLevel || 0;
        const method = document.getElementById("hitPointMethodSelect").value;
        document.getElementById("hitPointMethodDescription").textContent = method === "average"
          ? `Al subir de nivel: promedio d${profile.hitDie} (${averageHitDie(profile.hitDie)}) ${formatModifier(constitutionModifier)} CON${racialBonus ? ` y +${racialBonus} PV racial` : ""}; mínimo 1 PV.`
          : `Al subir de nivel: tira 1d${profile.hitDie} y suma ${formatModifier(constitutionModifier)} de CON${racialBonus ? ` y +${racialBonus} PV racial` : ""}; mínimo 1 PV.`;
      }

      function getAttributes() {
        const bonuses = selectedRaceId ? RACES[selectedRaceId].bonuses : {};
        return Object.fromEntries(ABILITIES.map(({ id }) => [id, (characterAttributes ? characterAttributes[id] : 10) + (bonuses[id] || 0)]));
      }

      function renderAttributePills(container, attributes) {
        container.replaceChildren();
        for (const { id, label } of ABILITIES) {
          const value = attributes[id];
          const pill = document.createElement("span");
          pill.className = "attribute-pill";
          const title = document.createElement("small");
          title.textContent = label;
          const score = document.createElement("strong");
          const modifier = abilityModifier(value);
          score.textContent = `${value} (${modifier >= 0 ? "+" : ""}${modifier})`;
          pill.append(title, score);
          container.append(pill);
        }
      }

      function rollAttributes() {
        rolledAttributeValues = ABILITIES.map(() => {
          const rolls = Array.from({ length: 4 }, () => rollDie(6)).sort((first, second) => first - second);
          return rolls.slice(1).reduce((total, roll) => total + roll, 0);
        });
        attributeAssignments = Object.fromEntries(ABILITIES.map(({ id }, index) => [id, index]));
        renderAttributeRolls();
        renderAttributeAssignments();
        updateAssignedAttributes();
      }

      function renderAttributeRolls() {
        const container = document.getElementById("attributeRolls");
        container.replaceChildren();
        rolledAttributeValues.forEach((value, index) => {
          const result = document.createElement("span");
          result.className = "attribute-roll";
          result.textContent = `Tirada ${index + 1}: ${value}`;
          container.append(result);
        });
      }

      function renderAttributeAssignments() {
        const container = document.getElementById("attributeAssignments");
        container.replaceChildren();
        for (const { id, label } of ABILITIES) {
          const field = document.createElement("label");
          field.className = "attribute-assignment";
          field.textContent = label;
          const select = document.createElement("select");
          select.dataset.abilityId = id;
          select.setAttribute("aria-label", `Resultado asignado a ${label}`);
          rolledAttributeValues.forEach((value, index) => {
            const option = document.createElement("option");
            option.value = String(index);
            option.textContent = `Tirada ${index + 1}: ${value}`;
            select.append(option);
          });
          select.value = String(attributeAssignments[id]);
          select.addEventListener("change", updateAttributeAssignment);
          field.append(select);
          container.append(field);
        }
      }

      function updateAttributeAssignment(event) {
        const abilityId = event.currentTarget.dataset.abilityId;
        const nextRollIndex = Number(event.currentTarget.value);
        if (!ABILITIES.some(ability => ability.id === abilityId) ||
            !Number.isInteger(nextRollIndex) || nextRollIndex < 0 || nextRollIndex >= rolledAttributeValues.length) {
          setMessage("No se pudo asignar ese resultado. Vuelve a elegir una tirada válida.");
          return;
        }
        const previousRollIndex = attributeAssignments[abilityId];
        const swappedAbility = ABILITIES.find(ability =>
          ability.id !== abilityId && attributeAssignments[ability.id] === nextRollIndex
        );
        if (swappedAbility) attributeAssignments[swappedAbility.id] = previousRollIndex;
        attributeAssignments[abilityId] = nextRollIndex;
        document.querySelectorAll("#attributeAssignments select").forEach(select => {
          select.value = String(attributeAssignments[select.dataset.abilityId]);
        });
        updateAssignedAttributes();
      }

      function updateAssignedAttributes() {
        characterAttributes = Object.fromEntries(ABILITIES.map(({ id }) => [
          id,
          rolledAttributeValues[attributeAssignments[id]]
        ]));
        normalizePreparedSpells(selectedClassId, 1, getAttributes(), false);
        renderPreparedSpellPicker();
        renderAttributePills(document.getElementById("creationAttributes"), getAttributes());
        updateDraconicAncestryDescription();
        updateClassPreview();
        updateHUD();
      }

      function renderTreasureButton() {
        const button = document.getElementById("openTreasureButton");
        const inTreasureRoom = isInRoom(treasureRoomId);
        button.hidden = !gameStarted || !playerState || !inTreasureRoom || treasureClaimed;
        button.disabled = !gameStarted || !playerState || !isPlayerTurn() || Boolean(combatState);
      }

      function renderRacePicker() {
        renderDraconicAncestryPicker();
        raceGrid.replaceChildren();
        for (const [id, race] of Object.entries(RACES)) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "race-option";
          button.dataset.raceId = id;
          button.setAttribute("aria-pressed", "false");
          const name = document.createElement("strong");
          name.textContent = `${race.icon} ${race.name}`;
          const trait = document.createElement("small");
          trait.textContent = race.trait;
          button.append(name, trait);
          button.addEventListener("click", () => selectRace(id));
          raceGrid.append(button);
        }
        document.getElementById("raceDescription").textContent = "Elige una raza para ver sus características.";
        document.getElementById("dwarfToolChoice").hidden = true;
        document.getElementById("draconicChoice").hidden = true;
      }

      function selectRace(id) {
        selectedRaceId = id;
        const race = RACES[id];
        for (const button of raceGrid.querySelectorAll(".race-option")) {
          const selected = button.dataset.raceId === id;
          button.classList.toggle("selected", selected);
          button.setAttribute("aria-pressed", String(selected));
        }
        document.getElementById("raceDescription").textContent = race.details || race.trait;
        document.getElementById("dwarfToolChoice").hidden = !race.toolChoice;
        document.getElementById("draconicChoice").hidden = !race.draconicAncestry;
        updateDraconicAncestryDescription();
        if (characterAttributes) {
          renderAttributePills(document.getElementById("creationAttributes"), getAttributes());
        }
        if (selectedClassId) selectClass(selectedClassId);
        else updateClassPreview();
        updateCharacterCreationValidation();
      }

      function resetCharacterRaceSelection() {
        selectedRaceId = null;
        for (const button of raceGrid.querySelectorAll(".race-option")) {
          button.classList.remove("selected");
          button.setAttribute("aria-pressed", "false");
        }
        document.getElementById("raceDescription").textContent = "Elige una raza para ver sus características.";
        document.getElementById("dwarfToolChoice").hidden = true;
        document.getElementById("draconicChoice").hidden = true;
        renderAttributePills(document.getElementById("creationAttributes"), getAttributes());
        updateDraconicAncestryDescription();
        updateCharacterCreationValidation();
      }

      function renderDraconicAncestryPicker() {
        const select = document.getElementById("draconicAncestrySelect");
        select.replaceChildren();
        const groups = new Map();
        for (const [id, ancestry] of Object.entries(DRACONIC_ANCESTRIES)) {
          if (!groups.has(ancestry.category)) groups.set(ancestry.category, []);
          groups.get(ancestry.category).push({ id, ancestry });
        }
        for (const [category, ancestries] of groups) {
          const group = document.createElement("optgroup");
          group.label = category;
          for (const { id, ancestry } of ancestries) {
            const option = document.createElement("option");
            option.value = id;
            option.textContent = `${ancestry.name} · resistencia ${ancestry.damageLabel}`;
            group.append(option);
          }
          select.append(group);
        }
        select.value = "red";
      }

      function updateDraconicAncestryDescription() {
        if (selectedRaceId !== "draconido") return;
        const ancestry = DRACONIC_ANCESTRIES[document.getElementById("draconicAncestrySelect").value];
        if (!ancestry) return;
        const attributes = getAttributes();
        const saveDc = 8 + PROFICIENCY_BONUS_BY_LEVEL(playerState ? playerState.level : 1) + abilityModifier(attributes.con);
        document.getElementById("raceDescription").textContent =
          `Dracónido: +2 FUE, +1 CAR. Ascendencia ${ancestry.name}; resistencia al daño ${ancestry.damageLabel}. Aliento en ${ancestry.shapeLabel}, CD ${saveDc} de Destreza.`;
      }

      function getSpellLevel(spell) {
        return spell.level === undefined ? 1 : spell.level;
      }

      function getSpellDamageDiceCount(spell, level) {
        if (getSpellLevel(spell) !== 0) return spell.diceCount || 1;
        if (level >= 17) return 4;
        if (level >= 11) return 3;
        if (level >= 5) return 2;
        return 1;
      }

      function getSpellStat(spell, classId) {
        return (spell.statByClass && spell.statByClass[classId]) || spell.stat || SPELLCASTING_ABILITIES[classId] || "wis";
      }

      function spellRequiresTarget(spell) {
        return Boolean(spell && spell.targetRequired !== false && !["heal", "shillelagh"].includes(spell.effect));
      }

      function getBreathDice(level) {
        return Math.min(5, 2 + Math.floor((level - 1) / 5));
      }

      function getSpellSlots(classId, level, spells) {
        if (!spells.some(id => getSpellLevel(SPELLS[id]) > 0)) return 0;
        if (classId === "bardo") {
          return BARD_SLOTS_BY_LEVEL[Math.min(20, Math.max(1, level))].reduce((total, slots) => total + slots, 0);
        }
        const fullCasterSlots = [0, 2, 3, 4, 4, 6, 7, 8, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 15, 15];
        const halfCasterSlots = [0, 0, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11];
        const artificerSlots = [0, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11];
        const warlockSlots = [0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4];
        const slotsByLevel = classId === "paladin" || classId === "explorador"
          ? halfCasterSlots
          : classId === "artificer"
            ? artificerSlots
            : classId === "brujo"
              ? warlockSlots
              : fullCasterSlots;
        return slotsByLevel[Math.min(20, Math.max(1, level))] || 0;
      }

      function getSpellSlotsByLevel(classId, level, spells) {
        if (!spells.some(id => getSpellLevel(SPELLS[id]) > 0)) return [];
        if (classId === "bardo") return [...BARD_SLOTS_BY_LEVEL[Math.min(20, Math.max(1, level))]];
        return [getSpellSlots(classId, level, spells)];
      }

      function getMaxSpellLevel(classId, level) {
        if (classId !== "bardo") return 1;
        return BARD_SLOTS_BY_LEVEL[Math.min(20, Math.max(1, level))].length;
      }

      function getPreparedSpellLimit(classId, level, attributes, spells = CLASS_SPELLS[classId] || []) {
        if (getSpellSlots(classId, level, spells) === 0) return 0;
        const ability = SPELLCASTING_ABILITIES[classId];
        if (!ability) return 0;
        const modifier = abilityModifier(attributes[ability]);
        let limit;
        if (classId === "mago" || classId === "clerigo" || classId === "druida") {
          limit = Math.max(1, level + modifier);
        } else if (classId === "artificer") {
          limit = Math.max(1, Math.ceil(level / 2) + modifier);
        } else if (classId === "paladin") {
          limit = Math.max(1, Math.floor(level / 2) + modifier);
        } else if (classId === "explorador") {
          const knownByLevel = [0, 0, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11];
          limit = knownByLevel[Math.min(20, level)] || 0;
        } else if (classId === "bardo") {
          limit = BARD_KNOWN_SPELLS_BY_LEVEL[Math.min(20, level)] || 0;
        } else if (classId === "hechicero") {
          const knownByLevel = [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 15, 15];
          limit = knownByLevel[Math.min(20, level)] || 0;
        } else {
          const knownByLevel = [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15];
          limit = knownByLevel[Math.min(20, level)] || 0;
        }
        const maxSpellLevel = getMaxSpellLevel(classId, level);
        return Math.min(limit, spells.filter(id => getSpellLevel(SPELLS[id]) > 0 && getSpellLevel(SPELLS[id]) <= maxSpellLevel).length);
      }

      function normalizePreparedSpells(classId, level, attributes, fillEmpty) {
        const maxSpellLevel = getMaxSpellLevel(classId, level);
        const available = (CLASS_SPELLS[classId] || []).filter(id =>
          getSpellLevel(SPELLS[id]) > 0 && getSpellLevel(SPELLS[id]) <= maxSpellLevel
        );
        const limit = getPreparedSpellLimit(classId, level, attributes);
        const prepared = available.filter(id => selectedPreparedSpells.has(id)).slice(0, limit);
        if (fillEmpty) {
          for (const id of available) {
            if (prepared.length >= limit) break;
            if (!prepared.includes(id)) prepared.push(id);
          }
        }
        selectedPreparedSpells = new Set(prepared);
      }

      function getKnownCantripLimit(classId, level) {
        return classId === "bardo"
          ? BARD_CANTRIPS_BY_LEVEL[Math.min(20, Math.max(1, level))]
          : Infinity;
      }

      function normalizeKnownCantrips(classId, level, fillEmpty) {
        if (classId !== "bardo") {
          selectedCantrips = new Set();
          return;
        }
        const available = (CLASS_SPELLS[classId] || []).filter(id => getSpellLevel(SPELLS[id]) === 0);
        const limit = getKnownCantripLimit(classId, level);
        const known = available.filter(id => selectedCantrips.has(id)).slice(0, limit);
        if (fillEmpty && known.length === 0) known.push(...available.slice(0, limit));
        if (fillEmpty) {
          for (const id of available) {
            if (known.length >= limit) break;
            if (!known.includes(id)) known.push(id);
          }
        }
        selectedCantrips = new Set(known);
      }

      function getUsableSpellIds(classId, level, preparedSpellIds, knownCantripIds = []) {
        const maxSpellLevel = getMaxSpellLevel(classId, level);
        return (CLASS_SPELLS[classId] || []).filter(id =>
          getSpellLevel(SPELLS[id]) === 0
            ? classId !== "bardo" || knownCantripIds.includes(id)
            : getSpellLevel(SPELLS[id]) <= maxSpellLevel &&
              getSpellSlots(classId, level, CLASS_SPELLS[classId] || []) > 0 &&
              preparedSpellIds.includes(id)
        );
      }

      function getAvailableSpellSlotIndex(state, spell) {
        if (!state || getSpellLevel(spell) === 0) return -1;
        const charges = state.spellChargesByLevel || [state.spellCharges];
        const firstSlot = selectedClassId === "bardo" ? getSpellLevel(spell) - 1 : 0;
        for (let index = firstSlot; index < charges.length; index++) {
          if (charges[index] > 0) return index;
        }
        return -1;
      }

      function consumeSpellSlot(state, slotIndex) {
        if (slotIndex < 0) return;
        state.spellChargesByLevel[slotIndex]--;
        state.spellCharges--;
      }

      function generate(seedText) {
        currentSeed = seedText;
        gameStarted = false;
        gameOver = false;
        fireUsed = false;
        merchantRoomId = null;
        merchantStock = [];
        merchantDialogue = "";
        treasureRoomId = null;
        treasureClaimed = false;
        playerState = null;
        activeEnemy = null;
        combatState = null;
        resetEncounterRewards();
        enemies = new Map();
        triggeredTraps.clear();
        knownTraps.clear();
        trapDifficulties.clear();
        const rand = randomFrom(hashSeed(seedText));
        const grid = Array.from({ length: H }, () => Array(W).fill("wall"));
        const rooms = [];
        const targetRooms = 8;

        for (let attempt = 0; attempt < 160 && rooms.length < targetRooms; attempt++) {
          const w = 4 + Math.floor(rand() * 5);
          const h = 3 + Math.floor(rand() * 4);
          const x = 1 + Math.floor(rand() * (W - w - 2));
          const y = 1 + Math.floor(rand() * (H - h - 2));
          const overlaps = rooms.some(room =>
            x < room.x + room.w + 1 && x + w + 1 > room.x &&
            y < room.y + room.h + 1 && y + h + 1 > room.y
          );
          if (overlaps) continue;

          const room = { x, y, w, h, cx: Math.floor(x + w / 2), cy: Math.floor(y + h / 2), type: "room" };
          rooms.push(room);
          carveRoom(grid, room);

          if (rooms.length > 1) {
            const previous = rooms[rooms.length - 2];
            if (rand() > 0.5) {
              carveHorizontal(grid, previous.cx, room.cx, previous.cy);
              carveVertical(grid, previous.cy, room.cy, room.cx);
            } else {
              carveVertical(grid, previous.cy, room.cy, previous.cx);
              carveHorizontal(grid, previous.cx, room.cx, room.cy);
            }
          }
        }

        const entrance = rooms[0];
        const distances = Array.from({ length: H }, () => Array(W).fill(Infinity));
        const queue = [[entrance.cx, entrance.cy]];
        distances[entrance.cy][entrance.cx] = 0;
        for (let index = 0; index < queue.length; index++) {
          const [x, y] = queue[index];
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nextX = x + dx;
            const nextY = y + dy;
            if (nextX < 0 || nextX >= W || nextY < 0 || nextY >= H ||
                grid[nextY][nextX] === "wall" || distances[nextY][nextX] !== Infinity) continue;
            distances[nextY][nextX] = distances[y][x] + 1;
            queue.push([nextX, nextY]);
          }
        }
        const boss = rooms.slice(1).reduce((farthest, room) =>
          distances[room.cy][room.cx] > distances[farthest.cy][farthest.cx] ? room : farthest
        );
        const restCandidates = rooms.filter(room => room !== entrance && room !== boss);
        const rest = restCandidates[Math.floor(restCandidates.length / 2)];
        entrance.type = "entrance";
        boss.type = "boss";
        rest.type = "rest";
        const marketCandidates = rooms.filter(room => room.type === "room");
        if (marketCandidates.length && rand() < 0.15) {
          const marketRoom = marketCandidates[Math.floor(rand() * marketCandidates.length)];
          marketRoom.type = "merchant";
          merchantRoomId = rooms.indexOf(marketRoom);
          const catalog = Object.keys(GEAR_ITEMS).filter(id => Number.isFinite(GEAR_ITEMS[id].priceGp));
          for (let index = catalog.length - 1; index > 0; index--) {
            const swapIndex = Math.floor(rand() * (index + 1));
            [catalog[index], catalog[swapIndex]] = [catalog[swapIndex], catalog[index]];
          }
          merchantStock = catalog.slice(0, Math.min(catalog.length, 5 + Math.floor(rand() * 11)));
          merchantDialogue = MERCHANT_DIALOGUES[Math.floor(rand() * MERCHANT_DIALOGUES.length)];
        }
        const treasureCandidates = rooms.filter(room => room.type === "room");
        if (treasureCandidates.length && rand() < 0.1) {
          const treasureRoom = treasureCandidates[Math.floor(rand() * treasureCandidates.length)];
          treasureRoom.type = "treasure";
          treasureRoomId = rooms.indexOf(treasureRoom);
        }

        const specialCells = new Map();
        const place = (room, type, count) => {
          const candidates = [];
          for (let y = room.y; y < room.y + room.h; y++) {
            for (let x = room.x; x < room.x + room.w; x++) {
              if (grid[y][x] !== "wall") candidates.push([x, y]);
            }
          }
          for (let i = candidates.length - 1; i > 0; i--) {
            const j = Math.floor(rand() * (i + 1));
            [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
          }
          let added = 0;
          for (const [x, y] of candidates) {
            if (added >= count) break;
            const key = `${x},${y}`;
            if (specialCells.has(key)) continue;
            specialCells.set(key, type);
            added++;
          }
        };

        place(entrance, "entrance", 1);
        place(boss, "boss", 1);
        place(rest, "campfire", 1);
        const merchantRoom = merchantRoomId === null ? null : rooms[merchantRoomId];
        if (merchantRoom) place(merchantRoom, "merchant", 1);
        const treasureRoom = treasureRoomId === null ? null : rooms[treasureRoomId];
        if (treasureRoom) place(treasureRoom, "treasure", 1);
        const ordinaryRooms = rooms.filter(room => room.type === "room");
        const darkRoomCandidates = [...ordinaryRooms];
        for (let i = darkRoomCandidates.length - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          [darkRoomCandidates[i], darkRoomCandidates[j]] = [darkRoomCandidates[j], darkRoomCandidates[i]];
        }
        const darkRooms = darkRoomCandidates.slice(0, Math.min(2, darkRoomCandidates.length));
        darkRooms.forEach(room => {
          room.dark = true;
          place(room, "dark-room", 1);
        });
        ordinaryRooms.forEach(room => {
          place(room, "goblin", 1);
        });
        const trapRooms = rooms.filter(room => room.type === "room");
        trapRooms.slice(0, Math.min(3, trapRooms.length)).forEach(room => place(room, "trap", 1));
        for (const [key, type] of specialCells) {
          if (type === "trap") trapDifficulties.set(key, 10 + Math.floor(rand() * 5));
        }

        const symbols = {
          entrance: { icon: "⌂", name: "Entrada", title: "Entrada de la cripta" },
          trap: { icon: "⌁", name: "Trampa de pinchos", title: "Los pinchos se activan al pisarla" },
          goblin: { icon: "♟", name: "Goblin", title: "Goblin" },
          boss: { icon: "♜", name: "Guardián de la cripta", title: "Jefe: Guardián de la cripta" },
          campfire: { icon: "♨", name: "Cámara de descanso", title: "Cámara de descanso con fogata" },
          "dark-room": { icon: "☾", name: "Sala oscura", title: "Sala oscura: usa visión en la oscuridad o una antorcha" },
          merchant: { icon: "¤", name: "Puesto del goblin comerciante", title: "Goblin comerciante" },
          treasure: { icon: "▣", name: "Sala del tesoro", title: "Cofre de tesoro" }
        };

        dungeonEl.replaceChildren();
        dungeonEl.style.gridTemplateColumns = `repeat(${W}, var(--cell))`;
        dungeonEl.setAttribute("aria-label", `Mazmorra procedural con ${rooms.length} salas`);
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            const tile = document.createElement("div");
            const type = specialCells.get(`${x},${y}`);
            const room = rooms.find(item => x >= item.x && x < item.x + item.w && y >= item.y && y < item.y + item.h);
            tile.className = `tile ${grid[y][x]}`;
            tile.dataset.x = x;
            tile.dataset.y = y;
            tile.dataset.type = type || "";
            tile.dataset.dark = String(Boolean(room && room.dark));
            tile.dataset.roomId = room ? String(rooms.indexOf(room)) : "";
            if (room && room.type === "boss") tile.classList.add("boss-room");
            else if (room && room.type === "rest") tile.classList.add("rest-room");
            else if (room) tile.classList.add("room");
            if (room && room.dark) tile.classList.add("dark-room");
            if (type) {
              const info = symbols[type];
              if (type !== "trap") tile.textContent = info.icon;
              if (type !== "trap") tile.title = info.title;
              tile.dataset.label = info.title;
              if (type !== "trap") tile.setAttribute("aria-label", info.title);
              tile.classList.add("special", type);
              if (type === "trap") tile.classList.add("hidden-trap");
            }
            dungeonEl.append(tile);
          }
        }

        const entranceCell = [...specialCells.entries()].find(([, type]) => type === "entrance")[0].split(",");
        playerPosition = { x: Number(entranceCell[0]), y: Number(entranceCell[1]) };
        renderPlayer();
        for (const [key, type] of specialCells) {
          if (type !== "goblin" && type !== "boss") continue;
          const isBoss = type === "boss";
          enemies.set(key, {
            x: Number(key.split(",")[0]),
            y: Number(key.split(",")[1]),
            type,
            name: isBoss ? "Guardián de la cripta" : "Goblin",
            hp: isBoss ? 44 : 7,
            maxHp: isBoss ? 44 : 7,
            attackBonus: isBoss ? 7 : 4,
            range: 1,
            armorClass: 15,
            dexterityModifier: isBoss ? 0 : 2,
            passivePerception: isBoss ? 12 : 11,
            stealthBonus: isBoss ? 2 : 6,
            canHide: true,
            hidden: false,
            stealthCheck: 0,
            surprised: false,
            hasTakenTurn: false,
            damageBonus: isBoss ? 4 : 2,
            damageDie: isBoss ? 8 : 6,
            speed: 30,
            reactionAvailable: true,
            looted: false,
            goldLooted: false,
            hasShortbow: !isBoss,
            hasScimitar: !isBoss,
            savingThrows: isBoss ? { dex: 1, con: 3, wis: 2 } : { dex: 2, con: 0, wis: 0 },
            xp: isBoss ? 100 : 50
          });
        }
        document.getElementById("roomCount").textContent = rooms.length;
        document.getElementById("sizeLabel").textContent = `${W} × ${H}`;
        updateHUD();
      }

      function carveRoom(grid, room) {
        for (let y = room.y; y < room.y + room.h; y++) {
          for (let x = room.x; x < room.x + room.w; x++) grid[y][x] = "floor";
        }
      }

      function carveHorizontal(grid, start, end, y) {
        for (let x = Math.min(start, end); x <= Math.max(start, end); x++) grid[y][x] = "floor";
      }

      function carveVertical(grid, start, end, x) {
        for (let y = Math.min(start, end); y <= Math.max(start, end); y++) grid[y][x] = "floor";
      }

      function renderClassPicker() {
        classGrid.replaceChildren();
        for (const [id, profile] of Object.entries(CLASSES)) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "class-option";
          button.dataset.classId = id;
          button.setAttribute("aria-pressed", "false");
          const icon = document.createElement("span");
          icon.textContent = profile.icon;
          const name = document.createElement("strong");
          name.textContent = profile.name;
          const note = document.createElement("small");
          note.textContent = profile.note;
          const hitDie = document.createElement("small");
          hitDie.className = "class-hit-die";
          hitDie.textContent = `Dado de golpe d${profile.hitDie}`;
          button.append(icon, name, note, hitDie);
          button.addEventListener("click", () => selectClass(id));
          classGrid.append(button);
        }
        if (selectedClassId) selectClass(selectedClassId);
        else {
          document.getElementById("proficiencyPicker").hidden = true;
          updateClassPreview();
        }
      }

      function renderProficiencyPicker(id) {
        const profile = CLASS_PROFICIENCIES[id];
        const picker = document.getElementById("proficiencyPicker");
        picker.replaceChildren();

        const summary = document.createElement("p");
        summary.className = "proficiency-summary";
        const tools = profile.tools.length ? profile.tools.join(", ") : "ninguna";
        summary.textContent = `Salvaciones: ${profile.saves.join(", ")} · Armaduras: ${profile.armor.join(", ")} · Armas: ${profile.weapons.join(", ")} · Herramientas: ${tools}${profile.original ? " · Competencias del artífice: adaptación original" : ""}`;
        picker.append(summary);

        const skillLabel = document.createElement("p");
        skillLabel.className = "proficiency-summary";
        skillLabel.textContent = `Elige ${profile.skillChoices} competencias de habilidad:`;
        picker.append(skillLabel);

        const options = document.createElement("div");
        options.className = "skill-options";
        for (const skill of profile.skills) {
          const button = document.createElement("button");
          const selected = selectedSkillProficiencies.has(skill);
          const skillInfo = SKILLS.find(item => item.name === skill);
          button.type = "button";
          button.className = `skill-option${selected ? " selected" : ""}`;
          button.title = `${ABILITY_LABELS[skillInfo.ability]}: ${skillInfo.description}`;
          button.append(document.createTextNode(skill));
          const ability = document.createElement("small");
          ability.textContent = ` (${ABILITY_LABELS[skillInfo.ability]})`;
          button.append(ability);
          button.setAttribute("aria-pressed", String(selected));
          button.addEventListener("click", () => toggleSkillProficiency(id, skill));
          options.append(button);
        }
        picker.append(options);
      }

      function renderPreparedSpellPicker() {
        const picker = document.getElementById("preparedSpellPicker");
        picker.replaceChildren();
        const spells = CLASS_SPELLS[selectedClassId] || [];
        const maxSpellLevel = getMaxSpellLevel(selectedClassId, gameStarted && playerState ? playerState.level : 1);
        const levelledSpells = spells.filter(id =>
          getSpellLevel(SPELLS[id]) > 0 && getSpellLevel(SPELLS[id]) <= maxSpellLevel
        );
        const cantrips = selectedClassId === "bardo"
          ? spells.filter(id => getSpellLevel(SPELLS[id]) === 0)
          : [];
        const level = gameStarted && playerState ? playerState.level : 1;
        const attributes = gameStarted && playerState ? playerState.attributes : getAttributes();
        const limit = getPreparedSpellLimit(selectedClassId, level, attributes, spells);
        const usesPreparedSpells = ["mago", "clerigo", "druida", "artificer", "paladin"].includes(selectedClassId);
        if (!levelledSpells.length && !cantrips.length) {
          picker.hidden = true;
          return;
        }
        picker.hidden = false;
        if (cantrips.length) {
          const cantripHeading = document.createElement("div");
          cantripHeading.className = "section-label";
          cantripHeading.textContent = `Trucos conocidos (${selectedCantrips.size}/${getKnownCantripLimit(selectedClassId, level)})`;
          const cantripDescription = document.createElement("p");
          cantripDescription.textContent = "Selecciona los trucos que conoce el bardo; no consumen ranuras.";
          const cantripOptions = document.createElement("div");
          cantripOptions.className = "prepared-spell-grid";
          for (const id of cantrips) {
            const label = document.createElement("label");
            const selected = selectedCantrips.has(id);
            label.className = `prepared-spell-option${selected ? " selected" : ""}`;
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = selected;
            checkbox.disabled = !selected && selectedCantrips.size >= getKnownCantripLimit(selectedClassId, level);
            checkbox.addEventListener("change", () => {
              if (checkbox.checked) selectedCantrips.add(id);
              else selectedCantrips.delete(id);
              renderPreparedSpellPicker();
              updateSpellOptions();
              updateCharacterCreationValidation();
              updateHUD();
            });
            const name = document.createElement("span");
            name.textContent = SPELLS[id].name;
            label.append(checkbox, name);
            cantripOptions.append(label);
          }
          picker.append(cantripHeading, cantripDescription, cantripOptions);
        }
        if (!levelledSpells.length) return;
        const heading = document.createElement("div");
        heading.className = "section-label";
        heading.textContent = limit
          ? `${usesPreparedSpells ? "Prepara conjuros" : "Conjuros conocidos"} (${selectedPreparedSpells.size}/${limit})`
          : "Conjuros bloqueados hasta obtener espacios";
        const description = document.createElement("p");
        description.textContent = limit
          ? `${usesPreparedSpells ? "Elige qué conjuros llevas preparados." : "Elige qué conjuros conoces."} Los trucos no gastan espacios.${selectedClassId === "bardo" ? " En esta tanda se incluyen conjuros hasta nivel 1; los niveles superiores se añadirán después." : ""}`
          : "Algunas clases obtienen espacios de conjuro al subir de nivel.";
        picker.append(heading, description);
        if (!limit) return;
        const options = document.createElement("div");
        options.className = "prepared-spell-grid";
        for (const id of levelledSpells) {
          const label = document.createElement("label");
          const selected = selectedPreparedSpells.has(id);
          label.className = `prepared-spell-option${selected ? " selected" : ""}`;
          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.checked = selected;
          checkbox.disabled = !selected && selectedPreparedSpells.size >= limit;
          checkbox.addEventListener("change", () => {
            if (checkbox.checked) selectedPreparedSpells.add(id);
            else selectedPreparedSpells.delete(id);
            renderPreparedSpellPicker();
            updateSpellOptions();
            updateCharacterCreationValidation();
            updateHUD();
          });
          const name = document.createElement("span");
          name.textContent = `Nivel ${getSpellLevel(SPELLS[id])} · ${SPELLS[id].name}${SPELLS[id].source ? ` (${SPELLS[id].source})` : ""}`;
          label.append(checkbox, name);
          options.append(label);
        }
        picker.append(options);
      }

      function getRogueFeaturesAtLevel(level, archetypeId) {
        const features = [];
        for (let featureLevel = 1; featureLevel <= Math.min(20, level); featureLevel++) {
          features.push(...(ROGUE_FEATURES[featureLevel] || []).map(feature => ({
            ...feature,
            level: featureLevel
          })));
          const archetype = ROGUE_ARCHETYPES[archetypeId];
          if (archetype) {
            features.push(...(archetype.features[featureLevel] || []).map(feature => ({
              ...feature,
              level: featureLevel
            })));
          }
        }
        return features;
      }

      function getBarbarianFeaturesAtLevel(level, pathId) {
        const features = [];
        for (let featureLevel = 1; featureLevel <= Math.min(20, level); featureLevel++) {
          features.push(...(BARBARIAN_FEATURES[featureLevel] || []).map(feature => ({
            ...feature,
            level: featureLevel
          })));
          const path = BARBARIAN_PATHS[pathId];
          if (path) {
            features.push(...(path.features[featureLevel] || []).map(feature => ({
              ...feature,
              level: featureLevel
            })));
          }
        }
        return features;
      }

      function getBarbarianRageLimit(level) {
        if (level >= 20) return Infinity;
        if (level >= 17) return 6;
        if (level >= 12) return 5;
        if (level >= 6) return 4;
        if (level >= 3) return 3;
        return 2;
      }

      function getBarbarianRageDamage(level) {
        return level >= 16 ? 4 : level >= 9 ? 3 : 2;
      }

      function appendRogueFeatureList(container, features) {
        const list = document.createElement("ul");
        list.className = "class-feature-list";
        for (const feature of features) {
          const item = document.createElement("li");
          const name = document.createElement("strong");
          name.textContent = `Nivel ${feature.level}: ${feature.name}`;
          item.append(name, document.createTextNode(feature.description));
          list.append(item);
        }
        container.append(list);
      }

      function getRogueExpertiseOptions() {
        const race = playerState
          ? RACES[playerState.raceId]
          : selectedRaceId ? RACES[selectedRaceId] : null;
        const skills = playerState
          ? playerState.skillProficiencies
          : [...selectedSkillProficiencies, ...(race ? race.skillProficiencies || [] : [])];
        return [...new Set([...skills, "Herramientas de ladrón"])];
      }

      function getRogueExpertiseLimit(level) {
        return level >= 6 ? 4 : 2;
      }

      function normalizeRogueExpertise() {
        const valid = new Set(getRogueExpertiseOptions());
        for (const expertise of selectedRogueExpertise) {
          if (!valid.has(expertise)) selectedRogueExpertise.delete(expertise);
        }
      }

      function renderRogueExpertisePicker(container, level) {
        const heading = document.createElement("div");
        heading.className = "section-label";
        const limit = getRogueExpertiseLimit(level);
        heading.textContent = `Pericia · elige ${limit} (${selectedRogueExpertise.size}/${limit})`;
        const description = document.createElement("p");
        description.className = "proficiency-summary";
        description.textContent = level >= 6
          ? "Elige competencias en las que ya eres competente; la Pericia duplica tu bonificador. A nivel 6 puedes tener cuatro."
          : "Elige dos competencias en las que ya eres competente; la Pericia duplica tu bonificador.";
        const options = document.createElement("div");
        options.className = "skill-options";
        for (const skill of getRogueExpertiseOptions()) {
          const label = document.createElement("label");
          label.className = "skill-option rogue-expertise-option";
          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.checked = selectedRogueExpertise.has(skill);
          checkbox.disabled = !checkbox.checked && selectedRogueExpertise.size >= limit;
          checkbox.addEventListener("change", () => {
            if (checkbox.checked) selectedRogueExpertise.add(skill);
            else selectedRogueExpertise.delete(skill);
            if (playerState) playerState.expertise = [...selectedRogueExpertise];
            updateCharacterCreationValidation();
            if (gameStarted) renderRogueFeatureSheet();
            else renderClassFeaturesPanel();
            updateHUD();
          });
          label.append(checkbox, document.createTextNode(skill));
          options.append(label);
        }
        container.append(heading, description, options);
      }

      function renderClassFeaturesPanel() {
        const panel = document.getElementById("classFeaturesPanel");
        panel.replaceChildren();
        panel.hidden = selectedClassId !== "picaro" && selectedClassId !== "barbaro";
        if (panel.hidden) return;

        if (selectedClassId === "barbaro") {
          const heading = document.createElement("div");
          heading.className = "section-label";
          heading.textContent = "Rasgos del bárbaro";
          const description = document.createElement("p");
          description.className = "proficiency-summary";
          description.textContent = "Elige una Senda primitiva. La senda se desarrolla en los niveles 3, 6, 10 y 14.";
          const pathLabel = document.createElement("label");
          pathLabel.textContent = "Senda primitiva";
          const pathSelect = document.createElement("select");
          pathSelect.id = "barbarianPathSelect";
          pathSelect.setAttribute("aria-label", "Senda primitiva del bárbaro");
          const placeholder = document.createElement("option");
          placeholder.value = "";
          placeholder.textContent = "Elige una senda";
          pathSelect.append(placeholder);
          for (const [id, path] of Object.entries(BARBARIAN_PATHS)) {
            const option = document.createElement("option");
            option.value = id;
            option.textContent = path.name;
            pathSelect.append(option);
          }
          pathSelect.value = selectedBarbarianPathId;
          pathSelect.addEventListener("change", () => {
            selectedBarbarianPathId = pathSelect.value;
            updateCharacterCreationValidation();
            renderClassFeaturesPanel();
            updateHUD();
          });
          pathLabel.append(pathSelect);

          const level = playerState ? playerState.level : 1;
          const totemControls = document.createElement("div");
          if (selectedBarbarianPathId === "totem") {
            const totemLabel = document.createElement("label");
            totemLabel.textContent = "Espíritu tótem (rasgos de niveles 3, 6 y 14)";
            const totemSelect = document.createElement("select");
            totemSelect.setAttribute("aria-label", "Espíritu tótem del bárbaro");
            for (const [id, name] of [
              ["bear", "Oso"], ["eagle", "Águila"], ["elk", "Alce"], ["tiger", "Tigre"], ["wolf", "Lobo"]
            ]) {
              const option = document.createElement("option");
              option.value = id;
              option.textContent = name;
              totemSelect.append(option);
            }
            totemSelect.value = playerState ? playerState.totemSpirit : selectedBarbarianTotem;
            totemSelect.addEventListener("change", () => {
              selectedBarbarianTotem = totemSelect.value;
              if (playerState) playerState.totemSpirit = selectedBarbarianTotem;
              renderClassFeaturesPanel();
              updateHUD();
            });
            totemLabel.append(totemSelect);
            const description = document.createElement("p");
            description.className = "proficiency-summary";
            description.textContent = "El oso resiste casi todo durante la Ira; águila dificulta ataques de oportunidad y permite correr; alce aumenta velocidad; tigre potencia saltos; lobo ayuda a aliados contra enemigos cercanos.";
            totemControls.append(totemLabel, description);
          }
          const rageSummary = document.createElement("p");
          rageSummary.className = "proficiency-summary";
          rageSummary.textContent = `Ira · ${getBarbarianRageDamage(level)} daño adicional · ${getBarbarianRageLimit(level) === Infinity ? "usos ilimitados" : `${getBarbarianRageLimit(level)} usos por descanso largo`}.`;
          const featureHeading = document.createElement("div");
          featureHeading.className = "section-label";
          featureHeading.textContent = `Rasgos disponibles · nivel ${level}`;
          const currentFeatures = document.createElement("div");
          appendRogueFeatureList(currentFeatures, getBarbarianFeaturesAtLevel(level, selectedBarbarianPathId));

          const progression = document.createElement("details");
          progression.className = "rogue-progression";
          const summary = document.createElement("summary");
          summary.textContent = "Progresión del bárbaro · niveles 1–20";
          const tableWrap = document.createElement("div");
          tableWrap.className = "rogue-table-wrap";
          const table = document.createElement("table");
          const tableHead = document.createElement("thead");
          const headerRow = document.createElement("tr");
          for (const label of ["Nivel", "Competencia", "Rasgos", "Iras", "Daño de ira"]) {
            const cell = document.createElement("th");
            cell.textContent = label;
            headerRow.append(cell);
          }
          tableHead.append(headerRow);
          const body = document.createElement("tbody");
          for (let featureLevel = 1; featureLevel <= 20; featureLevel++) {
            const row = document.createElement("tr");
            const features = getBarbarianFeaturesAtLevel(featureLevel, selectedBarbarianPathId)
              .filter(feature => feature.level === featureLevel)
              .map(feature => feature.name)
              .join(", ");
            const rageLimit = getBarbarianRageLimit(featureLevel);
            const values = [
              String(featureLevel),
              `+${PROFICIENCY_BONUS_BY_LEVEL(featureLevel)}`,
              features,
              rageLimit === Infinity ? "Ilimitadas" : String(rageLimit),
              `+${getBarbarianRageDamage(featureLevel)}`
            ];
            for (const value of values) {
              const cell = document.createElement("td");
              cell.textContent = value;
              row.append(cell);
            }
            body.append(row);
          }
          table.append(tableHead, body);
          tableWrap.append(table);
          progression.append(summary, tableWrap);
          panel.append(heading, description, pathLabel, totemControls, rageSummary, featureHeading, currentFeatures, progression);
          if (selectedBarbarianPathId === "wildMagic") {
            const wildMagicTable = document.createElement("details");
            wildMagicTable.className = "rogue-progression";
            const wildMagicSummary = document.createElement("summary");
            wildMagicSummary.textContent = "Tabla de Magia Salvaje · d100";
            const note = document.createElement("p");
            note.className = "proficiency-summary";
            note.textContent = "Tira 1d100 y consulta el resultado. Ningún efecto es permanente: los cambios en objetos, criaturas, características y entorno se revierten al terminar su duración, salvo las consecuencias normales del daño o la muerte. Los resultados narrativos quedan a criterio del DM.";
            const tableWrap = document.createElement("div");
            tableWrap.className = "rogue-table-wrap";
            const table = document.createElement("table");
            table.className = "wild-magic-table";
            const tableHead = document.createElement("thead");
            const headerRow = document.createElement("tr");
            for (const label of ["d100", "Efecto", "Tipo"]) {
              const cell = document.createElement("th");
              cell.scope = "col";
              cell.textContent = label;
              headerRow.append(cell);
            }
            tableHead.append(headerRow);
            const tableBody = document.createElement("tbody");
            for (const effect of BARBARIAN_WILD_MAGIC) {
              const row = document.createElement("tr");
              const rangeCell = document.createElement("td");
              rangeCell.textContent = effect.min === effect.max
                ? String(effect.min).padStart(2, "0")
                : `${String(effect.min).padStart(2, "0")}–${String(effect.max).padStart(2, "0")}`;
              const effectCell = document.createElement("td");
              const effectName = document.createElement("strong");
              effectName.textContent = effect.name;
              effectCell.append(effectName, document.createTextNode(effect.description));
              const typeCell = document.createElement("td");
              typeCell.textContent = effect.type;
              row.append(rangeCell, effectCell, typeCell);
              tableBody.append(row);
            }
            table.append(tableHead, tableBody);
            tableWrap.append(table);
            wildMagicTable.append(wildMagicSummary, note, tableWrap);
            panel.append(wildMagicTable);
          }
          return;
        }

        const heading = document.createElement("div");
        heading.className = "section-label";
        heading.textContent = "Rasgos del pícaro";
        const description = document.createElement("p");
        description.className = "proficiency-summary";
        description.textContent = "Elige un arquetipo; sus rasgos se desbloquean a partir del nivel 3.";
        const archetypeLabel = document.createElement("label");
        archetypeLabel.textContent = "Arquetipo";
        const archetypeSelect = document.createElement("select");
        archetypeSelect.id = "rogueArchetypeSelect";
        archetypeSelect.setAttribute("aria-label", "Arquetipo de pícaro");
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Elige un arquetipo";
        archetypeSelect.append(placeholder);
        for (const [id, archetype] of Object.entries(ROGUE_ARCHETYPES)) {
          const option = document.createElement("option");
          option.value = id;
          option.textContent = archetype.name;
          archetypeSelect.append(option);
        }
        archetypeSelect.value = selectedRogueArchetypeId;
        archetypeSelect.addEventListener("change", () => {
          selectedRogueArchetypeId = archetypeSelect.value;
          updateCharacterCreationValidation();
          renderClassFeaturesPanel();
          updateHUD();
        });
        archetypeLabel.append(archetypeSelect);

        const currentLevel = playerState ? playerState.level : 1;
        const expertisePicker = document.createElement("div");
        expertisePicker.className = "rogue-expertise-picker";
        renderRogueExpertisePicker(expertisePicker, currentLevel);
        const featureHeading = document.createElement("div");
        featureHeading.className = "section-label";
        featureHeading.textContent = `Rasgos disponibles · nivel ${currentLevel} · Ataque furtivo ${Math.ceil(currentLevel / 2)}d6`;
        const currentFeatures = document.createElement("div");
        appendRogueFeatureList(currentFeatures, getRogueFeaturesAtLevel(currentLevel, selectedRogueArchetypeId));

        const progression = document.createElement("details");
        progression.className = "rogue-progression";
        const summary = document.createElement("summary");
        summary.textContent = "Progresión del pícaro · niveles 1–20";
        const tableWrap = document.createElement("div");
        tableWrap.className = "rogue-table-wrap";
        const table = document.createElement("table");
        const header = document.createElement("thead");
        const headerRow = document.createElement("tr");
        for (const label of ["Nivel", "Competencia", "Rasgos", "Ataque furtivo"]) {
          const cell = document.createElement("th");
          cell.textContent = label;
          headerRow.append(cell);
        }
        header.append(headerRow);
        const body = document.createElement("tbody");
        for (let level = 1; level <= 20; level++) {
          const row = document.createElement("tr");
          const features = getRogueFeaturesAtLevel(level, selectedRogueArchetypeId)
            .filter(feature => feature.level === level)
            .map(feature => `${feature.name}: ${feature.description}`)
            .join(" · ");
          const values = [
            String(level),
            `+${PROFICIENCY_BONUS_BY_LEVEL(level)}`,
            features,
            `${Math.ceil(level / 2)}d6`
          ];
          for (const value of values) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.append(cell);
          }
          body.append(row);
        }
        table.append(header, body);
        tableWrap.append(table);
        progression.append(summary, tableWrap);
        panel.append(heading, description, archetypeLabel, expertisePicker, featureHeading, currentFeatures, progression);
      }

      function renderRogueFeatureSheet() {
        const card = document.getElementById("classFeatureCard");
        const sheet = document.getElementById("classFeatureSheet");
        sheet.replaceChildren();
        card.hidden = selectedClassId !== "picaro" && selectedClassId !== "barbaro";
        if (card.hidden) return;
        if (selectedClassId === "barbaro") {
          const level = playerState ? playerState.level : 1;
          const pathId = playerState ? playerState.barbarianPathId : selectedBarbarianPathId;
          const path = BARBARIAN_PATHS[pathId];
          const summary = document.createElement("p");
          summary.className = "proficiency-summary";
          summary.textContent = `${path ? path.name : "Sin senda"} · Ira ${playerState && playerState.rageActive ? "activa" : "inactiva"} · ${playerState ? playerState.rageUses : getBarbarianRageLimit(level)} usos restantes`;
          sheet.append(summary);
          appendRogueFeatureList(sheet, getBarbarianFeaturesAtLevel(level, pathId));
          return;
        }
        const level = playerState ? playerState.level : 1;
        const archetypeId = playerState ? playerState.rogueArchetypeId : selectedRogueArchetypeId;
        const summary = document.createElement("p");
        summary.className = "proficiency-summary";
        summary.textContent = `${ROGUE_ARCHETYPES[archetypeId] ? ROGUE_ARCHETYPES[archetypeId].name : "Sin arquetipo"} · Ataque furtivo ${Math.ceil(level / 2)}d6`;
        sheet.append(summary);
        appendRogueFeatureList(sheet, getRogueFeaturesAtLevel(level, archetypeId));
        const expertisePicker = document.createElement("div");
        expertisePicker.className = "rogue-expertise-picker";
        renderRogueExpertisePicker(expertisePicker, level);
        sheet.append(expertisePicker);
      }

      function renderRulesReference() {
        const skillReference = document.getElementById("skillReference");
        for (const skill of SKILLS) {
          const entry = document.createElement("div");
          const term = document.createElement("dt");
          term.textContent = `${skill.name} (${ABILITY_LABELS[skill.ability]})`;
          const description = document.createElement("dd");
          description.textContent = skill.description;
          entry.append(term, description);
          skillReference.append(entry);
        }
        const constitutionNote = document.createElement("div");
        const constitutionTerm = document.createElement("dt");
        constitutionTerm.textContent = "Constitución (CON)";
        const constitutionDescription = document.createElement("dd");
        constitutionDescription.textContent = "No tiene habilidades asociadas.";
        constitutionNote.append(constitutionTerm, constitutionDescription);
        skillReference.append(constitutionNote);

        const saveReference = document.getElementById("saveReference");
        for (const save of SAVING_THROWS) {
          const entry = document.createElement("div");
          const term = document.createElement("dt");
          term.textContent = `${save.name} (${ABILITY_LABELS[save.ability]})`;
          const description = document.createElement("dd");
          description.textContent = save.description;
          entry.append(term, description);
          saveReference.append(entry);
        }
      }

      function toggleSkillProficiency(classId, skill) {
        const profile = CLASS_PROFICIENCIES[classId];
        if (selectedSkillProficiencies.has(skill)) {
          selectedSkillProficiencies.delete(skill);
        } else if (selectedSkillProficiencies.size >= profile.skillChoices) {
          setMessage(`Puedes elegir solo ${profile.skillChoices} competencias de habilidad.`);
          return;
        } else {
          selectedSkillProficiencies.add(skill);
        }
        normalizeRogueExpertise();
        renderProficiencyPicker(classId);
        if (classId === "picaro") renderClassFeaturesPanel();
        updateCharacterCreationValidation();
        updateHUD();
      }

      function selectClass(id) {
        if (id !== "picaro") {
          selectedRogueArchetypeId = "";
          selectedRogueExpertise.clear();
        }
        if (id !== "barbaro") selectedBarbarianPathId = "";
        selectedClassId = id;
        if (id === "picaro") normalizeRogueExpertise();
        const proficiency = CLASS_PROFICIENCIES[id];
        selectedSkillProficiencies = new Set(
          [...selectedSkillProficiencies].filter(skill => proficiency.skills.includes(skill)).slice(0, proficiency.skillChoices)
        );
        for (const skill of proficiency.skills) {
          if (selectedSkillProficiencies.size >= proficiency.skillChoices) break;
          selectedSkillProficiencies.add(skill);
        }
        for (const button of classGrid.querySelectorAll(".class-option")) {
          const selected = button.dataset.classId === id;
          button.classList.toggle("selected", selected);
          button.setAttribute("aria-pressed", String(selected));
        }
        document.getElementById("proficiencyPicker").hidden = false;
        updateClassPreview();
        renderProficiencyPicker(id);
        renderClassFeaturesPanel();
        normalizePreparedSpells(id, 1, getAttributes(), true);
        normalizeKnownCantrips(id, 1, true);
        renderPreparedSpellPicker();
        updateSpellOptions();
        updateCharacterCreationValidation();
        updateHUD();
      }

      function resetCharacterClassSelection() {
        selectedClassId = null;
        selectedRogueArchetypeId = "";
        selectedRogueExpertise.clear();
        selectedBarbarianPathId = "";
        selectedBarbarianTotem = "bear";
        selectedSkillProficiencies = new Set();
        selectedPreparedSpells = new Set();
        selectedCantrips = new Set();
        for (const button of classGrid.querySelectorAll(".class-option")) {
          button.classList.remove("selected");
          button.setAttribute("aria-pressed", "false");
        }
        document.getElementById("proficiencyPicker").hidden = true;
        renderClassFeaturesPanel();
        updateClassPreview();
        renderPreparedSpellPicker();
        updateSpellOptions();
        updateCharacterCreationValidation();
        updateHUD();
      }

      function updateClassPreview() {
        const preview = document.getElementById("classPreview");
        preview.replaceChildren();
        if (!selectedClassId || !selectedRaceId) {
          preview.textContent = !selectedClassId && !selectedRaceId
            ? "Elige una raza y una clase para ver sus características."
            : !selectedClassId
              ? "Elige una clase para ver sus características."
              : "Elige una raza para ver las características de tu clase.";
          document.getElementById("hitPointMethodDescription").textContent = !selectedClassId
            ? "Elige una clase para ver los puntos de golpe."
            : "Elige una raza para ver los puntos de golpe.";
          return;
        }
        const profile = CLASSES[selectedClassId];
        const attributes = getAttributes();
        const race = RACES[selectedRaceId];
        const averageGain = Math.max(1, averageHitDie(profile.hitDie) + abilityModifier(attributes.con)) + (race.hpPerLevel || 0);
        const levelingText = document.getElementById("hitPointMethodSelect").value === "roll"
          ? `tirada d${profile.hitDie} + CON/nivel`
          : `promedio +${averageGain} PV/nivel`;
        const name = document.createElement("strong");
        name.textContent = `${profile.icon} ${profile.name} · ${race.shortName}`;
        const stats = document.createElement("span");
        stats.textContent = `Dado de golpe d${profile.hitDie} · PV iniciales ${startingHitPoints(selectedClassId, attributes, race)} · ${levelingText} · ${profile.skill}`;
        preview.append(name, stats);
        updateHitPointMethodDescription();
      }

      function createStartingEquipment(classId, race) {
        const kit = STARTING_GEAR[classId];
        const inventory = [...new Set([...kit.weapons, ...(race.racialGear || []), "torch"])];
        if (kit.shield) inventory.push("shield");
        const hasDarkvision = race.darkvision > 0;
        let mainHand = kit.primary;
        if (!hasDarkvision && GEAR_ITEMS[mainHand].hands === 2) mainHand = kit.backup;
        const offHand = !hasDarkvision
          ? "torch"
          : kit.shield && GEAR_ITEMS[mainHand].hands === 1 ? "shield" : "";
        const ammunition = { arrows: 0, bolts: 0 };
        for (const itemId of inventory) {
          const item = GEAR_ITEMS[itemId];
          if (item && item.ammunition) ammunition[item.ammunition] = Math.max(ammunition[item.ammunition], 20);
        }
        return {
          armor: kit.armor,
          inventory,
          ammunition,
          equipment: { main: mainHand, off: offHand }
        };
      }

      function isTorchEquipped(state) {
        return state && state.equipment && (state.equipment.main === "torch" || state.equipment.off === "torch");
      }

      function getEquippedWeapon(state) {
        if (!state || !state.equipment) return null;
        const main = GEAR_ITEMS[state.equipment.main];
        if (main && main.type === "weapon") return main;
        const off = GEAR_ITEMS[state.equipment.off];
        return off && off.type === "weapon" ? off : null;
      }

      function getEquippedWeaponId(state) {
        if (!state || !state.equipment) return "";
        const main = GEAR_ITEMS[state.equipment.main];
        if (main && main.type === "weapon") return state.equipment.main;
        const off = GEAR_ITEMS[state.equipment.off];
        return off && off.type === "weapon" ? state.equipment.off : "";
      }

      function getEquippedMeleeWeaponId(state) {
        if (!state || !state.equipment) return "";
        for (const slot of ["main", "off"]) {
          const item = GEAR_ITEMS[state.equipment[slot]];
          if (item && item.type === "weapon" && !(item.properties || []).includes("ranged")) {
            return state.equipment[slot];
          }
        }
        return "";
      }

      function getEquippedShieldBonus(state) {
        if (!state || !state.equipment) return 0;
        return state.equipment.main === "shield" || state.equipment.off === "shield" ? 2 : 0;
      }

      function getArmorClassFor(armor, dexterityModifier, shieldBonus = 0, racialBonus = 0) {
        const armorRules = {
          "Ninguna": { base: 10, dexterity: "all" },
          "Túnica": { base: 10, dexterity: "all" },
          "Ropa de viaje": { base: 10, dexterity: "all" },
          "Acolchada": { base: 11, dexterity: "all" },
          "Cuero": { base: 11, dexterity: "all" },
          "Cuero tachonado": { base: 12, dexterity: "all" },
          "Cuero endurecido": { base: 12, dexterity: "medium" },
          "Pieles": { base: 12, dexterity: "medium" },
          "Camisa de malla": { base: 13, dexterity: "medium" },
          "Cota de escamas": { base: 14, dexterity: "medium" },
          "Peto": { base: 14, dexterity: "medium" },
          "Semiplacas": { base: 15, dexterity: "medium" },
          "Armadura de anillas": { base: 14, dexterity: "none" },
          "Cota de malla": { base: 16, dexterity: "none" },
          "Armadura de bandas": { base: 17, dexterity: "none" },
          "Armadura de placas": { base: 18, dexterity: "none" }
        };
        const rule = armorRules[armor];
        if (!rule) throw new Error(`Armadura desconocida: ${armor}`);
        const dexterityBonus = rule.dexterity === "all"
          ? dexterityModifier
          : rule.dexterity === "medium" ? Math.min(2, dexterityModifier) : 0;
        return rule.base + dexterityBonus + shieldBonus + racialBonus;
      }

      function getPlayerArmorClass() {
        if (!playerState) return 10;
        const form = playerState.form ? WILD_SHAPES[playerState.form] : null;
        if (form) return form.armorClass;
        if (selectedClassId === "barbaro" && playerState.armor === "Ninguna") {
          return 10 + abilityModifier(playerState.attributes.dex) +
            abilityModifier(playerState.attributes.con) +
            getEquippedShieldBonus(playerState) +
            (RACES[playerState.raceId].armorClassBonus || 0);
        }

        return getArmorClassFor(
          playerState.armor,
          abilityModifier(playerState.attributes.dex),
          getEquippedShieldBonus(playerState),
          RACES[playerState.raceId].armorClassBonus || 0
        );
      }

      function isWearingHeavyArmor() {
        return ["Armadura de anillas", "Cota de malla", "Armadura de bandas", "Armadura de placas"]
          .includes(playerState.armor);
      }

      function getWeaponAbility(weapon, state = playerState) {
        if (!weapon) return "str";
        if (state && state.shillelaghTurns > 0 && ["staff", "club"].includes(getEquippedWeaponId(state))) {
          return SPELLCASTING_ABILITIES[selectedClassId] || "wis";
        }
        if ((weapon.properties || []).includes("ranged")) return "dex";
        if ((weapon.properties || []).includes("finesse")) {
          const selection = state && state.weaponAbility;
          if (selection === "str" || selection === "dex") return selection;
          return abilityModifier(state.attributes.dex) > abilityModifier(state.attributes.str) ? "dex" : "str";
        }
        return "str";
      }

      function isWeaponProficient(weapon) {
        if (!weapon) return false;
        const profile = CLASS_PROFICIENCIES[selectedClassId];
        const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        const classWeapons = profile.weapons.map(normalize);
        const broadProficiency = weapon.category === "simple" && classWeapons.includes("simples") ||
          weapon.category === "martial" && classWeapons.includes("marciales");
        const specificProficiency = (weapon.proficiencyNames || []).some(name =>
          classWeapons.includes(normalize(name)) ||
          (playerState.racialWeapons || []).some(racial => normalize(racial) === normalize(name))
        );
        return broadProficiency || specificProficiency;
      }

      function getPlayerTurnResources() {
        return combatState && combatState.playerResources;
      }

      function canUsePlayerResource(resource) {
        const resources = getPlayerTurnResources();
        return !combatState || Boolean(resources && resources[resource]);
      }

      function getPlayerSpeedInSquares() {
        const fastMovement = selectedClassId === "barbaro" &&
          playerState.level >= 5 &&
          !isWearingHeavyArmor()
          ? 2
          : 0;
        return Math.floor((playerState.speed || 30) / 5) + (playerState.movementBonus || 0) + fastMovement;
      }

      function resetPlayerTurnResources() {
        if (!combatState) return;
        const speed = getPlayerSpeedInSquares();
        if (selectedClassId === "barbaro") {
          playerState.extraAttacksRemaining = playerState.level >= 5 ? 1 : 0;
          playerState.attackActionUsed = false;
        }
        combatState.playerResources = {
          action: true,
          bonusAction: true,
          reaction: true,
          movement: speed,
          baseMovement: speed,
          disengaging: false
        };
        playerState.dodging = false;
        playerState.readiedAttack = false;
        playerState.recklessDefense = false;
      }

      function consumePlayerResource(resource, message) {
        if (!gameStarted || !playerState || !isPlayerTurn()) return false;
        const resources = getPlayerTurnResources();
        if (!resources) {
          setMessage(message);
          updateHUD();
          return true;
        }
        if (!resources[resource]) {
          if (resource === "action" &&
              selectedClassId === "barbaro" &&
              playerState.level >= 5 &&
              playerState.attackActionUsed &&
              playerState.extraAttacksRemaining > 0) {
            playerState.extraAttacksRemaining--;
            setMessage(message);
            updateHUD();
            return true;
          }
          setMessage(resource === "action"
            ? "Ya usaste tu acción este turno."
            : "Ya usaste tu acción adicional este turno.");
          updateHUD();
          return false;
        }
        resources[resource] = false;
        setMessage(message);
        updateHUD();
        return true;
      }

      function updateWeaponAbilityOptions() {
        const field = document.getElementById("weaponAbilityField");
        const select = document.getElementById("weaponAbilitySelect");
        if (!playerState) {
          field.hidden = true;
          return;
        }
        const weapon = getEquippedWeapon(playerState);
        if (!weapon || !(weapon.properties || []).includes("finesse")) {
          field.hidden = true;
          return;
        }
        field.hidden = false;
        const previous = playerState.weaponAbility || "dex";
        select.replaceChildren(
          new Option("Fuerza (FUE)", "str"),
          new Option("Destreza (DES)", "dex")
        );
        playerState.weaponAbility = previous;
        select.value = previous;
      }

      function canEquipItemInSlot(itemId, slot) {
        if (!playerState || !playerState.inventory.includes(itemId) ||
            !["main", "off"].includes(slot)) return false;
        const item = GEAR_ITEMS[itemId];
        if (!item || !["weapon", "shield", "light"].includes(item.type)) return false;
        if (selectedClassId === "druida" && item.type === "shield" && item.metalArmor) return false;
        if (playerState.equipment.main === itemId || playerState.equipment.off === itemId) return false;
        if (item.hands === 2 && slot === "off") return false;
        const otherSlot = slot === "main" ? "off" : "main";
        const otherItem = GEAR_ITEMS[playerState.equipment[otherSlot]];
        if (item.hands === 2 && playerState.equipment[otherSlot]) return false;
        if (otherItem && otherItem.hands === 2) return false;
        return true;
      }

      function canEquipArmor(itemId) {
        const item = GEAR_ITEMS[itemId];
        if (!playerState || !playerState.inventory.includes(itemId) || !item || item.type !== "armor") return false;
        if (selectedClassId === "druida" && item.metalArmor) return false;
        const category = item.armorCategory.toLowerCase();
        const proficiencies = [
          ...CLASS_PROFICIENCIES[selectedClassId].armor,
          ...(playerState.armorProficiencies || [])
        ];
        return proficiencies.some(proficiency =>
          proficiency.toLowerCase().includes(category)
        );
      }

      function getInventoryItemDetails(item) {
        if (item.type === "armor") {
          return `Armadura ${item.armorCategory.toLowerCase()} · ${item.metalArmor ? "metálica" : "no metálica"}`;
        }
        if (item.type === "ammunition") return `Munición · ${item.amount} unidades`;
        if (item.type === "potion") return "Poción consumible";
        const hands = `${item.hands} ${item.hands === 1 ? "mano" : "manos"}`;
        if (item.type === "weapon") {
          const dice = `${item.diceCount || 1}d${item.die}`;
          const versatile = item.versatileDie ? ` · versátil 1d${item.versatileDie}` : "";
          const range = item.range ? ` · alcance ${item.range}/${item.longRange || item.range} casillas` : "";
          return `Arma · daño ${dice}${versatile}${range} · ${hands}`;
        }
        if (item.type === "shield") return "Escudo · +2 CA · 1 mano";
        if (item.type === "light") return "Ilumina salas oscuras · 1 mano";
        return hands;
      }

      function renderInventory() {
        const list = document.getElementById("inventoryList");
        list.replaceChildren();
        document.getElementById("inventoryCount").textContent = `${playerState.inventory.length} objetos`;

        for (const itemId of playerState.inventory) {
          const item = GEAR_ITEMS[itemId];
          if (!item) throw new Error(`Objeto desconocido en el inventario: ${itemId}`);

          const row = document.createElement("li");
          row.className = "inventory-item";
          const name = document.createElement("strong");
          name.textContent = item.name;
          const details = document.createElement("small");
          details.textContent = getInventoryItemDetails(item);
          const equippedSlots = ["main", "off"].filter(slot => playerState.equipment[slot] === itemId);
          const status = document.createElement("p");
          status.className = "inventory-item-status";
          status.textContent = item.type === "armor" && playerState.armor === item.armorName
            ? "Armadura equipada"
            : equippedSlots.length
              ? `Equipado en mano ${equippedSlots.map(slot => slot === "main" ? "principal" : "secundaria").join(" y ")}`
              : "En la mochila";
          const actions = document.createElement("div");
          actions.className = "inventory-actions";

          if (item.type === "armor") {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "inventory-action";
            button.dataset.action = "equip-armor";
            button.dataset.itemId = itemId;
            button.disabled = playerState.armor === item.armorName || !canEquipArmor(itemId);
            button.textContent = selectedClassId === "druida" && item.metalArmor
              ? "Druida: armadura metálica no permitida"
              : button.disabled ? "No competente" : "Equipar armadura";
            actions.append(button);
          } else if (["weapon", "shield", "light"].includes(item.type) && equippedSlots.length) {
            for (const slot of equippedSlots) {
              const button = document.createElement("button");
              button.type = "button";
              button.className = "inventory-action";
              button.dataset.action = "unequip";
              button.dataset.itemId = itemId;
              button.dataset.slot = slot;
              button.textContent = `Desequipar · ${slot === "main" ? "principal" : "secundaria"}`;
              actions.append(button);
            }
          } else if (["weapon", "shield", "light"].includes(item.type)) {
            for (const slot of ["main", "off"]) {
              if (item.hands === 2 && slot === "off") continue;
              const button = document.createElement("button");
              button.type = "button";
              button.className = "inventory-action";
              button.dataset.action = "equip";
              button.dataset.itemId = itemId;
              button.dataset.slot = slot;
              button.disabled = !canEquipItemInSlot(itemId, slot);
              button.textContent = selectedClassId === "druida" && item.type === "shield" && item.metalArmor
                ? "Druida: escudo metálico no permitido"
                : `Equipar · mano ${slot === "main" ? "principal" : "secundaria"}`;
              actions.append(button);
            }
          }

          row.append(name, details, status, actions);
          list.append(row);
        }
      }

      function renderEquipment() {
        const card = document.getElementById("equipmentCard");
        card.hidden = !gameStarted || !playerState;
        if (!gameStarted || !playerState || !playerState.equipment) return;

        document.getElementById("armorText").textContent = `Armadura: ${playerState.armor}`;
        const unequipArmorButton = document.getElementById("unequipArmorButton");
        unequipArmorButton.hidden = selectedClassId !== "barbaro";
        unequipArmorButton.disabled = selectedClassId !== "barbaro" || playerState.armor === "Ninguna";
        unequipArmorButton.textContent = playerState.armor === "Ninguna" ? "Sin armadura" : "Desequipar armadura";
        document.getElementById("lootStatus").textContent =
          `Oro: ${formatCurrency(playerState.gold)} · Pociones: ${playerState.potions} · Flechas: ${playerState.ammunition.arrows} · Virotes: ${playerState.ammunition.bolts}`;
        renderInventory();

        const race = RACES[playerState.raceId];
        const torchHand = playerState.equipment.main === "torch" ? "principal" : "secundaria";
        const status = document.getElementById("equipmentStatus");
        status.classList.toggle("warning", !race.darkvision && !isTorchEquipped(playerState));
        if (race.darkvision) {
          status.textContent = `Visión en la oscuridad: ${race.darkvision} pies.${getEquippedShieldBonus(playerState) ? " Escudo: +2 CA." : ""}`;
        } else if (isTorchEquipped(playerState)) {
          status.textContent = `Antorcha encendida en la mano ${torchHand}: ilumina las salas oscuras.${getEquippedShieldBonus(playerState) ? " Escudo: +2 CA." : ""}`;
        } else {
          status.textContent = `Sin visión en la oscuridad: equipa la antorcha para ver esas salas.${getEquippedShieldBonus(playerState) ? " Escudo: +2 CA." : ""}`;
        }
        updateWeaponAbilityOptions();
      }

      function changeEquipment(slot, value) {
        if (!playerState || !playerState.equipment) return;
        if (value && !canEquipItemInSlot(value, slot)) {
          setMessage("No puedes equipar ese objeto en esa mano.");
          renderEquipment();
          return;
        }
        playerState.equipment[slot] = value || "";
        renderPlayer();
        updateHUD();
      }

      function equipArmor(itemId) {
        const item = GEAR_ITEMS[itemId];
        if (!canEquipArmor(itemId)) {
          setMessage(selectedClassId === "druida" && item && item.metalArmor
            ? "El druida no puede equipar armaduras metálicas."
            : "Tu personaje no es competente con esa armadura.");
          updateHUD();
          return;
        }
        playerState.armor = item.armorName;
        setMessage(`Te equipas la armadura: ${item.name}.`);
        updateHUD();
      }

      function unequipBarbarianArmor() {
        if (!gameStarted || selectedClassId !== "barbaro" || !playerState ||
            playerState.armor === "Ninguna") return;
        playerState.armor = "Ninguna";
        setMessage("Te quitas la armadura; se aplica Defensa sin armadura.");
        updateHUD();
      }

      function formatCurrency(gold) {
        const copper = Math.round(gold * 100);
        if (copper >= 100) return `${(copper / 100).toFixed(copper % 100 ? 2 : 0)} po`;
        if (copper >= 10 && copper % 10 === 0) return `${copper / 10} pp`;
        return `${copper} pc`;
      }

      function isInRoom(roomId) {
        const tile = dungeonEl.children[playerPosition.y * W + playerPosition.x];
        return Boolean(tile && roomId !== null && Number(tile.dataset.roomId) === roomId);
      }

      function renderMerchant() {
        const card = document.getElementById("merchantCard");
        const inShop = gameStarted && playerState && isInRoom(merchantRoomId) && !combatState;
        card.hidden = !inShop;
        if (!inShop) return;
        document.getElementById("merchantDialogue").textContent = merchantDialogue;
        const stock = document.getElementById("merchantStock");
        stock.replaceChildren();
        for (const itemId of merchantStock) {
          const item = GEAR_ITEMS[itemId];
          const row = document.createElement("li");
          row.className = "merchant-stock-item";
          const label = document.createElement("span");
          const name = document.createElement("strong");
          name.textContent = item.name;
          const details = document.createElement("small");
          details.textContent = getInventoryItemDetails(item);
          label.append(name, details);
          const owned = ["weapon", "shield", "light", "armor"].includes(item.type) &&
            (playerState.inventory.includes(itemId) || item.type === "armor" && playerState.armor === item.armorName);
          const button = document.createElement("button");
          button.type = "button";
          button.className = "inventory-action merchant-buy";
          button.dataset.itemId = itemId;
          button.textContent = owned ? "Ya lo tienes" : `Comprar · ${formatCurrency(item.priceGp)}`;
          button.disabled = owned || playerState.gold < item.priceGp;
          row.append(label, button);
          stock.append(row);
        }
      }

      function buyMerchantItem(itemId) {
        const item = GEAR_ITEMS[itemId];
        if (!gameStarted || !playerState || !isInRoom(merchantRoomId) ||
            combatState || !merchantStock.includes(itemId) || !item) return;
        if (playerState.gold < item.priceGp) {
          setMessage(`No tienes suficiente oro para comprar ${item.name}.`);
          return;
        }
        const owned = ["weapon", "shield", "light", "armor"].includes(item.type) &&
          (playerState.inventory.includes(itemId) || item.type === "armor" && playerState.armor === item.armorName);
        if (owned) return;
        playerState.gold = Math.round((playerState.gold - item.priceGp) * 100) / 100;
        if (item.type === "potion") {
          playerState.potions++;
        } else if (item.type === "ammunition") {
          playerState.ammunition[item.ammunition] += item.amount;
        } else {
          playerState.inventory.push(itemId);
        }
        merchantStock = merchantStock.filter(id => id !== itemId);
        setMessage(`Compras ${item.name} por ${formatCurrency(item.priceGp)}.`);
        updateHUD();
      }

      function openTreasureChest() {
        if (!gameStarted || !playerState || treasureRoomId === null ||
            !isInRoom(treasureRoomId) || treasureClaimed || combatState) return;
        treasureClaimed = true;
        const gold = 4 + rollDie(6);
        playerState.gold += gold;
        const potionFound = rollDie(2) === 1;
        if (potionFound) playerState.potions++;
        setMessage(`Abres el cofre: encuentras ${gold} po${potionFound ? " y una poción de curación" : ""}.`);
        updateHUD();
      }

      function setGameScreen(showGame) {
        classPanel.hidden = showGame;
        document.getElementById("gameToolbar").hidden = !showGame;
        document.getElementById("gameWorkspace").hidden = !showGame;
        document.getElementById("changeClassButton").hidden = !showGame;
        const screen = showGame ? document.getElementById("gameWorkspace") : classPanel;
        screen.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      function getCharacterCreationValidationMessage() {
        const hasName = Boolean(document.getElementById("characterName").value.trim());
        const hasClass = Boolean(selectedClassId);
        const hasRace = Boolean(selectedRaceId);
        if (!hasName && !hasRace && !hasClass) return "Escribe un nombre y elige una raza y una clase antes de comenzar.";
        if (!hasName && !hasRace) return "Escribe un nombre y elige una raza antes de comenzar.";
        if (!hasName && !hasClass) return "Escribe un nombre y elige una clase antes de comenzar.";
        if (!hasRace && !hasClass) return "Elige una raza y una clase antes de comenzar.";
        if (!hasName) return "Escribe un nombre para tu personaje antes de comenzar.";
        if (!hasRace) return "Elige una raza antes de comenzar.";
        if (!hasClass) return "Elige una clase antes de comenzar.";
        if (selectedClassId === "picaro" && !selectedRogueArchetypeId) {
          return "Elige el arquetipo de tu pícaro.";
        }
        if (selectedClassId === "picaro" && selectedRogueExpertise.size !== getRogueExpertiseLimit(1)) {
          return "Elige dos competencias para Pericia.";
        }
        if (selectedClassId === "barbaro" && !selectedBarbarianPathId) {
          return "Elige la Senda primitiva de tu bárbaro.";
        }
        if (selectedClassId === "bardo") {
          const cantripLimit = getKnownCantripLimit(selectedClassId, 1);
          if (selectedCantrips.size !== cantripLimit) {
            return `Elige exactamente ${cantripLimit} trucos para tu bardo.`;
          }
          const spellLimit = getPreparedSpellLimit(selectedClassId, 1, getAttributes());
          if (selectedPreparedSpells.size !== spellLimit) {
            return `Elige exactamente ${spellLimit} conjuros de nivel 1 para tu bardo.`;
          }
        }
        return "";
      }

      function updateCharacterCreationValidation() {
        const validation = document.getElementById("creationValidation");
        if (validation.hidden) return;
        const message = getCharacterCreationValidationMessage();
        validation.textContent = message;
        validation.hidden = !message;
      }

      function validateCharacterCreation() {
        const validation = document.getElementById("creationValidation");
        const message = getCharacterCreationValidationMessage();
        validation.textContent = message;
        validation.hidden = !message;
        if (!message) return true;
        setMessage(message);
        showToast(message);
        if (!document.getElementById("characterName").value.trim()) {
          document.getElementById("characterName").focus();
        } else if (!selectedRaceId) {
          raceGrid.scrollIntoView({ behavior: "smooth", block: "center" });
          const firstRace = raceGrid.querySelector(".race-option");
          if (firstRace) firstRace.focus();
        } else if (selectedClassId === "bardo" &&
            (selectedCantrips.size !== getKnownCantripLimit(selectedClassId, 1) ||
             selectedPreparedSpells.size !== getPreparedSpellLimit(selectedClassId, 1, getAttributes()))) {
          document.getElementById("preparedSpellPicker").scrollIntoView({ behavior: "smooth", block: "center" });
        } else if (selectedClassId === "picaro" && !selectedRogueArchetypeId) {
          document.getElementById("classFeaturesPanel").scrollIntoView({ behavior: "smooth", block: "center" });
          document.getElementById("rogueArchetypeSelect").focus();
        } else if (selectedClassId === "picaro" && selectedRogueExpertise.size !== getRogueExpertiseLimit(1)) {
          document.getElementById("classFeaturesPanel").scrollIntoView({ behavior: "smooth", block: "center" });
        } else if (selectedClassId === "barbaro" && !selectedBarbarianPathId) {
          document.getElementById("classFeaturesPanel").scrollIntoView({ behavior: "smooth", block: "center" });
          document.getElementById("barbarianPathSelect").focus();
        } else {
          classGrid.scrollIntoView({ behavior: "smooth", block: "center" });
          const firstClass = classGrid.querySelector(".class-option");
          if (firstClass) firstClass.focus();
        }
        return false;
      }

      function startAdventure() {
        if (!validateCharacterCreation()) return;
        const characterName = document.getElementById("characterName").value.trim();
        if (selectedSkillProficiencies.size !== CLASS_PROFICIENCIES[selectedClassId].skillChoices) {
          setMessage(`Elige exactamente ${CLASS_PROFICIENCIES[selectedClassId].skillChoices} competencias de habilidad.`);
          document.getElementById("proficiencyPicker").scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        if (rolledAttributeValues.length !== ABILITIES.length ||
            new Set(Object.values(attributeAssignments)).size !== ABILITIES.length) {
          setMessage("Asigna una tirada diferente a cada una de las seis características.");
          document.getElementById("attributeAssignments").scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        const seed = randomSeed();
        generate(seed);
        const profile = CLASSES[selectedClassId];
        const race = RACES[selectedRaceId];
        const attributes = getAttributes();
        const draconicAncestryId = race.draconicAncestry
          ? document.getElementById("draconicAncestrySelect").value
          : null;
        if (race.draconicAncestry && !DRACONIC_ANCESTRIES[draconicAncestryId]) {
          setMessage("Elige una ascendencia dracónica válida antes de comenzar.");
          return;
        }
        const maxHp = startingHitPoints(selectedClassId, attributes, race);
        const spells = CLASS_SPELLS[selectedClassId] || [];
        const preparedSpells = [...selectedPreparedSpells];
        const spellSlots = getSpellSlots(selectedClassId, 1, spells);
        const spellSlotsByLevel = getSpellSlotsByLevel(selectedClassId, 1, spells);
        const startingEquipment = createStartingEquipment(selectedClassId, race);
        playerState = {
          name: characterName,
          raceId: selectedRaceId,
          draconicAncestryId,
          resistances: draconicAncestryId ? [DRACONIC_ANCESTRIES[draconicAncestryId].damageType] : [],
          attributes,
          skillProficiencies: [...new Set([...selectedSkillProficiencies, ...(race.skillProficiencies || [])])],
          racialToolProficiency: race.toolChoice ? document.getElementById("dwarfToolSelect").value : "",
          racialWeapons: race.racialWeapons || [],
          armorProficiencies: race.armorProficiencies || [],
          armor: startingEquipment.armor,
          inventory: startingEquipment.inventory,
          ammunition: startingEquipment.ammunition,
          equipment: startingEquipment.equipment,
          level: 1,
          rogueArchetypeId: selectedClassId === "picaro" ? selectedRogueArchetypeId : "",
          expertise: selectedClassId === "picaro" ? [...selectedRogueExpertise] : [],
          barbarianPathId: selectedClassId === "barbaro" ? selectedBarbarianPathId : "",
          totemSpirit: selectedClassId === "barbaro" ? selectedBarbarianTotem : "",
          rageUses: selectedClassId === "barbaro" ? getBarbarianRageLimit(1) : 0,
          rageActive: false,
          rageTurnsRemaining: 0,
          rageActivityThisTurn: false,
          recklessAttackPending: false,
          recklessDefense: false,
          wildMagicRolls: 0,
          wildMagicEffect: null,
          wildMagicMaxDamageTurns: 0,
          wildMagicAdvantageTurns: 0,
          wildMagicResistanceTurns: 0,
          sneakAttackTurn: "",
          stealthCheckTotal: 0,
          hitPointMethod: document.getElementById("hitPointMethodSelect").value,
          xp: 0,
          xpNext: 100,
          hp: maxHp,
          maxHp,
          speed: race.speed || 30,
          weaponAbility: "dex",
          shillelaghTurns: 0,
          skillCooldown: 0,
          spells,
          preparedSpells,
          knownCantrips: [...selectedCantrips],
          spellSlots,
          spellCharges: spellSlots,
          spellSlotsByLevel,
          spellChargesByLevel: [...spellSlotsByLevel],
          temporarySpellHp: 0,
          magicalLight: false,
          trapProtection: false,
          movementBonus: 0,
          markedEnemy: null,
          wildShapeUses: 2,
          form: null,
          formHp: 0,
          breathUses: selectedRaceId === "draconido" ? 1 : 0,
          stealthed: false,
          prone: false,
          dodging: false,
          readiedAttack: false,
          gold: 0,
          potions: 0
        };
        gameStarted = true;
        gameOver = false;
        fireUsed = false;
        activeEnemy = null;
        combatState = null;
        setGameScreen(true);
        document.getElementById("startGameButton").textContent = "Comenzar aventura →";
        setMessage(`${characterName}, ${profile.name} ${race.shortName.toLowerCase()}, la cripta te espera. Gana experiencia y derrota al Guardián.`);
        renderPlayer();
        updateSpellOptions();
        updateWildShape();
        updateHUD();
        checkForEnemyDetection();
      }

      function distanceBetween(first, second) {
        return Math.max(Math.abs(first.x - second.x), Math.abs(first.y - second.y));
      }

      function hasHostileCreatureInMeleeRange() {
        return [...enemies.values()].some(enemy =>
          isEnemyAlive(enemy) && distanceBetween(playerPosition, enemy) <= 1
        );
      }

      function getSkillProficiencyBonus(skillName) {
        if (!playerState) return 0;
        const classTools = CLASS_PROFICIENCIES[selectedClassId].tools;
        const proficient = playerState.skillProficiencies.includes(skillName) ||
          classTools.includes(skillName) ||
          playerState.racialToolProficiency === skillName;
        if (!proficient) return 0;
        const multiplier = (playerState.expertise || []).includes(skillName) ? 2 : 1;
        return PROFICIENCY_BONUS_BY_LEVEL(playerState.level) * multiplier;
      }

      function getPlayerPassivePerception() {
        const state = playerState;
        const race = state ? RACES[state.raceId] : selectedRaceId ? RACES[selectedRaceId] : null;
        const attributes = state ? state.attributes : characterAttributes ? getAttributes() : null;
        if (!attributes) return 10;
        const skills = state
          ? state.skillProficiencies
          : [...selectedSkillProficiencies, ...(race ? race.skillProficiencies || [] : [])];
        const expertise = state ? state.expertise || [] : [...selectedRogueExpertise];
        const level = state ? state.level : 1;
        const proficiency = skills.includes("Percepción")
          ? PROFICIENCY_BONUS_BY_LEVEL(level) * (expertise.includes("Percepción") ? 2 : 1)
          : 0;
        return 10 + abilityModifier(attributes.wis) + proficiency;
      }

      function getEnemyPassivePerception(enemy) {
        return Number.isFinite(enemy.passivePerception) ? enemy.passivePerception : 10;
      }

      function canEnemyDetectPlayer(enemy) {
        const canSeePosition = distanceBetween(playerPosition, enemy) <= 12 &&
          hasLineOfSight(playerPosition.x, playerPosition.y, enemy.x, enemy.y);
        return canSeePosition &&
          (!playerState.stealthed || (playerState.stealthCheckTotal || 0) < getEnemyPassivePerception(enemy));
      }

      function canPlayerDetectEnemy(enemy) {
        if (!enemy.hidden) return true;
        if (!canPlayerSeeEnemy(enemy)) return false;
        return getPlayerPassivePerception() >= (enemy.stealthCheck || 0);
      }

      function getNearbyUndiscoveredTraps(range) {
        if (!gameStarted || !playerState) return [];
        const race = RACES[playerState.raceId];
        const hasTorch = isTorchEquipped(playerState);
        return [...trapDifficulties.keys()]
          .filter(key => !knownTraps.has(key))
          .map(key => {
            const [x, y] = key.split(",").map(Number);
            return { key, x, y, tile: getTileAt(x, y) };
          })
          .filter(trap => trap.tile &&
            distanceBetween(playerPosition, trap) <= range &&
            canSeeTile(trap.tile, race, hasTorch));
      }

      function applyPlayerStealthCheck(total) {
        playerState.stealthCheckTotal = total;
        playerState.stealthed = true;
        const nearbyEnemies = [...enemies.values()].filter(enemy =>
          distanceBetween(playerPosition, enemy) <= 12 &&
          hasLineOfSight(playerPosition.x, playerPosition.y, enemy.x, enemy.y)
        );
        const detectedBy = nearbyEnemies.filter(canEnemyDetectPlayer);
        if (nearbyEnemies.length && detectedBy.length === nearbyEnemies.length) {
          playerState.stealthed = false;
        }
        if (!activeEnemy || !canPlayerDetectEnemy(activeEnemy)) {
          activeEnemy = nearbyEnemies
            .filter(enemy => canPlayerDetectEnemy(enemy) && canPlayerSeeEnemy(enemy))
            .sort((first, second) => distanceBetween(playerPosition, first) - distanceBetween(playerPosition, second))[0] || null;
        }
        return { nearbyEnemies, detectedBy };
      }

      function setInitiativeTrackerMinimized(minimized) {
        initiativeTrackerBody.hidden = minimized;
        initiativeTracker.classList.toggle("minimized", minimized);
        initiativeTrackerToggle.textContent = minimized ? "+" : "−";
        initiativeTrackerToggle.setAttribute("aria-expanded", String(!minimized));
        initiativeTrackerToggle.setAttribute(
          "aria-label",
          minimized ? "Expandir tabla de iniciativa" : "Minimizar tabla de iniciativa"
        );
      }

      function updateHUD() {
        renderRogueFeatureSheet();
        if ((!selectedClassId || !selectedRaceId) && !gameStarted) {
          const race = selectedRaceId ? RACES[selectedRaceId] : null;
          document.getElementById("heroIcon").textContent = race ? race.icon : "✦";
          document.getElementById("heroName").textContent =
            document.getElementById("characterName").value.trim() || "Aventurero";
          document.getElementById("heroClass").textContent = selectedClassId
            ? `${CLASSES[selectedClassId].name} · nivel 1`
            : "Elige una clase";
          document.getElementById("heroRace").textContent = race
            ? `${race.shortName} · ${race.trait}`
            : "Elige una raza";
          initiativeTracker.hidden = true;
          setInitiativeTrackerMinimized(false);
          return;
        }
        const profile = CLASSES[selectedClassId];
        const race = RACES[gameStarted && playerState ? playerState.raceId : selectedRaceId];
        const form = playerState && playerState.form ? WILD_SHAPES[playerState.form] : null;
        const ancestry = playerState && playerState.draconicAncestryId
          ? DRACONIC_ANCESTRIES[playerState.draconicAncestryId]
          : selectedRaceId === "draconido"
            ? DRACONIC_ANCESTRIES[document.getElementById("draconicAncestrySelect").value]
            : null;
        document.getElementById("heroIcon").textContent = form ? form.icon : profile.icon;
        document.getElementById("heroName").textContent = playerState ? playerState.name : document.getElementById("characterName").value.trim() || "Aventurero";
        document.getElementById("heroClass").textContent = `${profile.name} · nivel ${playerState ? playerState.level : 1}`;
        document.getElementById("heroRace").textContent = form
          ? `Forma: ${form.name}`
          : ancestry
            ? `${race.shortName} · ${ancestry.name} · resistencia ${ancestry.damageLabel}`
            : `${race.shortName} · ${race.trait}`;
        const currentLevel = playerState ? playerState.level : 1;
        const proficiencyBonus = PROFICIENCY_BONUS_BY_LEVEL(currentLevel);
        document.getElementById("proficiencyBonusText").textContent = `+${proficiencyBonus}`;
        const classProficiencies = CLASS_PROFICIENCIES[selectedClassId];
        const chosenSkills = playerState ? playerState.skillProficiencies : [...selectedSkillProficiencies];
        const hitPointMethod = playerState ? playerState.hitPointMethod : document.getElementById("hitPointMethodSelect").value;
        document.getElementById("proficiencySheet").textContent = [
          `Dado de golpe: d${profile.hitDie} · método de nivel: ${hitPointMethod === "roll" ? "tirada" : "promedio"}`,
          `Salvaciones: ${classProficiencies.saves.join(", ")}`,
          `Armaduras: ${classProficiencies.armor.join(", ")}`,
          `Armaduras raciales: ${(playerState ? playerState.armorProficiencies : race.armorProficiencies || []).join(", ") || "ninguna"}`,
          `Armas: ${classProficiencies.weapons.join(", ")}`,
          `Armas raciales: ${(playerState ? playerState.racialWeapons : race.racialWeapons || []).join(", ") || "ninguna"}`,
          `Herramientas: ${classProficiencies.tools.length ? classProficiencies.tools.join(", ") : "ninguna"}`,
          `Herramienta racial: ${playerState ? playerState.racialToolProficiency || "ninguna" : race.toolChoice ? document.getElementById("dwarfToolSelect").value : "ninguna"}`,
          `Resistencias: ${ancestry ? ancestry.damageLabel : "ninguna"}`,
          `Habilidades: ${[...new Set([...chosenSkills, ...(race.skillProficiencies || [])])].join(", ") || "sin elegir"} (+${proficiencyBonus})`,
          `Pericia: ${(playerState ? playerState.expertise : [...selectedRogueExpertise]).join(", ") || "ninguna"}`,
          `Percepción pasiva: ${getPlayerPassivePerception()}`
        ].join("\n");
        const previewHp = startingHitPoints(selectedClassId, getAttributes(), race);
        const hp = playerState ? playerState.hp : previewHp;
        const maxHp = playerState ? playerState.maxHp : previewHp;
        document.getElementById("healthText").textContent = form
          ? `${playerState.formHp} forma · ${hp} vida`
          : playerState
            ? `${hp} / ${maxHp}${playerState.temporarySpellHp ? ` · +${playerState.temporarySpellHp} PV temporales` : ""}`
            : `${maxHp} (al comenzar)`;
        const healthBar = document.getElementById("healthBar");
        const visibleHealth = form ? playerState.formHp / form.hp : hp / maxHp;
        healthBar.style.width = `${Math.max(0, visibleHealth * 100)}%`;
        healthBar.classList.toggle("low", visibleHealth <= 0.3);
        const previewEquipment = STARTING_GEAR[selectedClassId];
        const armorClass = playerState
          ? getPlayerArmorClass()
          : getArmorClassFor(
            previewEquipment.armor,
            abilityModifier(playerState ? playerState.attributes.dex : getAttributes().dex),
            previewEquipment.shield ? 2 : 0,
            race.armorClassBonus || 0
          );
        document.getElementById("armorClassStat").textContent = armorClass;
        document.getElementById("levelText").textContent = playerState ? playerState.level : "1";
        document.getElementById("xpText").textContent = playerState ? `${playerState.xp} / ${playerState.xpNext} XP` : "0 / 100 XP";
        document.getElementById("xpBar").style.width = playerState ? `${playerState.xp / playerState.xpNext * 100}%` : "0%";
        renderAttributePills(document.getElementById("attributeSheet"), playerState ? playerState.attributes : characterAttributes ? getAttributes() : Object.fromEntries(ABILITIES.map(({ id }) => [id, 10])));
        const remainingGoblins = [...enemies.values()].filter(enemy => enemy.type.startsWith("goblin")).length;
        document.getElementById("goblinCount").textContent = gameStarted || playerState ? remainingGoblins : "—";
        const enemyName = document.getElementById("enemyName");
        const enemyHealthBar = document.getElementById("enemyHealthBar");
        enemyName.textContent = activeEnemy
          ? `${activeEnemy.name} · CA ${activeEnemy.armorClass} · ${activeEnemy.hp}/${activeEnemy.maxHp} PV`
          : "Sin enemigos a la vista";
        enemyHealthBar.style.width = activeEnemy ? `${Math.max(0, activeEnemy.hp / activeEnemy.maxHp * 100)}%` : "0%";
        const playerTurn = isPlayerTurn();
        document.getElementById("combatTurnStatus").textContent = combatState
          ? `Ronda ${combatState.round} · ${playerTurn ? "Tu turno" : `Turno de ${combatState.order[combatState.turnIndex].name}`}`
          : "Exploración";
        const initiativeTrackerWasHidden = initiativeTracker.hidden;
        initiativeTracker.hidden = !combatState;
        if (!combatState || initiativeTrackerWasHidden) setInitiativeTrackerMinimized(false);
        initiativeTrackerStatus.textContent = combatState
          ? `Ronda ${combatState.round} · ${playerTurn ? "Tu turno" : `Turno de ${combatState.order[combatState.turnIndex].name}`}`
          : "";
        const turnResources = document.getElementById("turnResources");
        const resources = getPlayerTurnResources();
        const actionAvailable = !combatState || !resources || resources.action;
        const bonusActionAvailable = !combatState || !resources || resources.bonusAction;
        turnResources.hidden = !combatState;
        turnResources.replaceChildren();
        const appendTurnResource = (label, available, className = "") => {
          const chip = document.createElement("span");
          chip.className = `turn-resource ${available ? "ready" : "spent"} ${className}`.trim();
          chip.textContent = label;
          turnResources.append(chip);
        };
        if (combatState) {
          if (!playerTurn || !resources) {
            const waiting = document.createElement("span");
            waiting.className = "turn-resource waiting";
            waiting.textContent = "Esperando tu turno";
            turnResources.append(waiting);
          } else {
            appendTurnResource(`Acción ${resources.action ? "disponible" : "usada"}`, resources.action);
            appendTurnResource(`Adicional ${resources.bonusAction ? "disponible" : "usada"}`, resources.bonusAction);
            appendTurnResource(`Reacción ${resources.reaction ? "disponible" : "usada"}`, resources.reaction);
            appendTurnResource(`Movimiento ${resources.movement}/${resources.baseMovement}`, resources.movement > 0, "movement");
          }
        }
        const endTurnButton = document.getElementById("endTurnButton");
        endTurnButton.hidden = !combatState;
        endTurnButton.disabled = !combatState || !playerTurn;
        const initiativeOrder = document.getElementById("initiativeOrder");
        initiativeOrder.hidden = !combatState;
        initiativeOrder.replaceChildren();
        if (combatState) {
          combatState.order.forEach((entry, index) => {
            const item = document.createElement("li");
            const isCurrent = index === combatState.turnIndex;
            const rank = document.createElement("span");
            rank.className = "initiative-rank";
            rank.textContent = String(index + 1);
            rank.setAttribute("aria-hidden", "true");
            const name = document.createElement("span");
            name.className = "initiative-name";
            const hiddenEnemy = entry.kind === "enemy" && !canPlayerDetectEnemy(entry.actor);
            name.textContent = hiddenEnemy ? "Enemigo oculto" : entry.name;
            const score = document.createElement("strong");
            score.className = "initiative-score";
            score.textContent = String(entry.initiative);
            item.setAttribute("aria-label", `${hiddenEnemy ? "Enemigo oculto" : entry.name}, iniciativa ${entry.initiative}${isCurrent ? ", turno actual" : ""}`);
            if (isCurrent) item.setAttribute("aria-current", "step");
            item.classList.toggle("current", isCurrent);
            item.append(rank, name, score);
            initiativeOrder.append(item);
          });
        }
        const extraAttackAvailable = selectedClassId === "barbaro" &&
          playerState && playerState.level >= 5 &&
          playerState.attackActionUsed &&
          playerState.extraAttacksRemaining > 0;
        document.getElementById("attackButton").disabled =
          !gameStarted || !activeEnemy || !playerTurn || (!actionAvailable && !extraAttackAvailable);
        const recklessAttackButton = document.getElementById("recklessAttackButton");
        recklessAttackButton.hidden = selectedClassId !== "barbaro" || !playerState || playerState.level < 2;
        recklessAttackButton.disabled = !gameStarted || !playerTurn || !actionAvailable ||
          !playerState || playerState.level < 2;
        recklessAttackButton.textContent = playerState && playerState.recklessAttackPending
          ? "Ataque imprudente preparado"
          : "Preparar Ataque imprudente";
        const isTransformed = Boolean(form);
        document.getElementById("skillButton").disabled = !gameStarted || !activeEnemy || !playerTurn || !actionAvailable || isTransformed || playerState.skillCooldown > 0;
        const selectedSpell = SPELLS[document.getElementById("spellSelect").value];
        const selectedIsCantrip = selectedSpell && getSpellLevel(selectedSpell) === 0;
        const selectedSpellId = document.getElementById("spellSelect").value;
        const selectedSpellPrepared = selectedSpell &&
          (selectedIsCantrip
            ? selectedClassId !== "bardo" || Boolean(playerState && playerState.knownCantrips.includes(selectedSpellId))
            : Boolean(playerState && playerState.preparedSpells.includes(selectedSpellId)));
        const spellNeedsTarget = spellRequiresTarget(selectedSpell);
        const spellTargetSelect = document.getElementById("spellTargetSelect");
        const spellTargetField = document.getElementById("spellTargetField");
        const spellTargets = updateSpellTargetOptions(selectedSpell);
        const selectedSpellTarget = spellTargetSelect.value
          ? enemies.get(spellTargetSelect.value)
          : null;
        spellTargetField.hidden = !spellNeedsTarget;
        spellTargetField.querySelector("label").textContent = selectedSpell && (selectedSpell.shape || selectedSpell.radius > 0)
          ? "Centro / dirección"
          : "Objetivo del conjuro";
        const castSpellButton = document.getElementById("castSpellButton");
        const spellCanBeCast = selectedSpell && selectedSpellPrepared &&
          (selectedIsCantrip || getAvailableSpellSlotIndex(playerState, selectedSpell) >= 0);
        const spellResourceAvailable = !combatState || !resources ||
          (selectedSpell && selectedSpell.actionType === "bonus" ? resources.bonusAction : resources.action);
        const spellEquipmentReady = !selectedSpell || selectedSpell.effect !== "shillelagh" ||
          ["staff", "club"].includes(getEquippedWeaponId(playerState));
        castSpellButton.disabled =
          !gameStarted || !playerState || !playerState.spells.length || !playerTurn || !spellResourceAvailable || !spellCanBeCast || !spellEquipmentReady ||
          (spellNeedsTarget && (!selectedSpellTarget || !spellTargets.includes(selectedSpellTarget))) ||
          (selectedSpell && selectedSpell.effect === "heal" && playerState.hp >= playerState.maxHp) ||
          isTransformed;
        castSpellButton.textContent = !selectedSpell
          ? "Elige un conjuro"
          : selectedIsCantrip
            ? `Lanzar ${selectedSpell.name} · V`
            : playerState && playerState.spellCharges > 0
              ? `Lanzar ${selectedSpell.name} · V`
              : "Sin ranuras · conjuro";
        const racialAbilityButton = document.getElementById("racialAbilityButton");
        racialAbilityButton.hidden = race !== RACES.draconido;
        racialAbilityButton.disabled = !gameStarted || !activeEnemy || !playerTurn || !actionAvailable || !playerState || playerState.breathUses <= 0 || isTransformed;
        racialAbilityButton.textContent = playerState && playerState.breathUses > 0 && ancestry
          ? `Aliento ${ancestry.damageLabel} · ${getBreathDice(playerState.level)}d6`
          : "Aliento agotado";
        const adjacentUnlootedGoblin = [...enemies.values()].some(enemy =>
          enemy.type.startsWith("goblin") && !enemy.looted && distanceBetween(playerPosition, enemy) <= 1
        );
        const nearbyTraps = getNearbyUndiscoveredTraps(2);
        const stealthButton = document.getElementById("stealthButton");
        stealthButton.hidden = !gameStarted;
        stealthButton.disabled = !gameStarted || !playerTurn || (Boolean(combatState) && !actionAvailable);
        stealthButton.textContent = playerState && playerState.stealthed ? "Salir del sigilo · N" : "Entrar en sigilo · N";
        const pickpocketButton = document.getElementById("pickpocketButton");
        pickpocketButton.hidden = !gameStarted || !adjacentUnlootedGoblin;
        pickpocketButton.disabled = !gameStarted || !playerTurn || !actionAvailable || !playerState.stealthed || !adjacentUnlootedGoblin;
        const investigateButton = document.getElementById("investigateButton");
        investigateButton.hidden = !gameStarted || nearbyTraps.length === 0;
        investigateButton.disabled = !gameStarted || !playerTurn || !actionAvailable || nearbyTraps.length === 0;
        const usePotionButton = document.getElementById("usePotionButton");
        usePotionButton.hidden = !gameStarted || !playerState || playerState.potions <= 0;
        usePotionButton.disabled = !gameStarted || !playerTurn || !actionAvailable || !playerState || playerState.potions <= 0 || playerState.hp >= playerState.maxHp;
        const cunningActionAvailable = selectedClassId === "picaro" && playerState && playerState.level >= 2;
        document.getElementById("bonusActionField").hidden = !combatState || !cunningActionAvailable;
        const bonusActionButton = document.getElementById("bonusActionButton");
        bonusActionButton.hidden = !combatState || !cunningActionAvailable;
        bonusActionButton.disabled = !combatState || !playerTurn || !bonusActionAvailable;
        const barbarianRageButton = document.getElementById("barbarianRageButton");
        const isBarbarian = selectedClassId === "barbaro" && Boolean(playerState);
        barbarianRageButton.hidden = !isBarbarian;
        barbarianRageButton.disabled = !isBarbarian || !playerTurn ||
          !bonusActionAvailable ||
          (!playerState.rageActive && playerState.rageUses <= 0);
        barbarianRageButton.textContent = playerState && playerState.rageActive
          ? "Terminar Ira · BA"
          : `Entrar en Ira · ${playerState ? playerState.rageUses : 0}`;
        document.getElementById("endTurnButton").hidden = !combatState;
        document.getElementById("endTurnButton").disabled = !combatState || !playerTurn;
        for (const button of document.querySelectorAll(".move-control")) {
          button.disabled = !gameStarted || !playerTurn || Boolean(combatState && resources && resources.movement <= 0);
        }
        const skillButton = document.getElementById("skillButton");
        skillButton.textContent = activeEnemy && playerState && playerState.skillCooldown > 0
          ? `${profile.skill} · ${playerState.skillCooldown} turnos`
          : `${profile.skill} · Q`;
        const currentTile = dungeonEl.children[playerPosition.y * W + playerPosition.x];
        document.getElementById("restButton").disabled =
          !gameStarted || !playerState || !currentTile || currentTile.dataset.type !== "campfire" || fireUsed || Boolean(combatState);
        document.getElementById("restButton").textContent = fireUsed ? "Fogata agotada" : "Descansar · H";
        const availableSpells = CLASS_SPELLS[selectedClassId] || [];
        const spellListLabel = ["mago", "clerigo", "druida", "artificer", "paladin"].includes(selectedClassId)
          ? "Preparados"
          : "Conocidos";
        const hasCantrips = availableSpells.some(id => getSpellLevel(SPELLS[id]) === 0);
        const spellSlotSummary = playerState && selectedClassId === "bardo" && playerState.spellSlotsByLevel
          ? playerState.spellSlotsByLevel
            .map((slots, index) => slots ? `${index + 1}º nivel ${playerState.spellChargesByLevel[index]}/${slots}` : "")
            .filter(Boolean)
            .join(" · ")
          : playerState ? `${playerState.spellCharges}/${playerState.spellSlots}` : "";
        const cantripSummary = selectedClassId === "bardo"
          ? ` · trucos: ${playerState ? playerState.knownCantrips.length : selectedCantrips.size}/${getKnownCantripLimit(selectedClassId, playerState ? playerState.level : 1)}`
          : hasCantrips ? " · trucos sin límite" : "";
        document.getElementById("spellCharges").textContent = playerState && playerState.spellSlots
          ? `${spellListLabel}: ${playerState.preparedSpells.length}${cantripSummary} · ranuras: ${spellSlotSummary} · recuperables en la fogata`
          : availableSpells.length ? "Sin ranuras de conjuro disponibles." : "Esta clase no tiene conjuros.";
        updateSpellDescription();
        updateSpellPreview();
        updateWildShape();
        renderEquipment();
        updateVisibility();
        renderMerchant();
        renderTreasureButton();
      }

      function updateSpellOptions() {
        const spellSelect = document.getElementById("spellSelect");
        const level = gameStarted && playerState ? playerState.level : 1;
        const prepared = gameStarted && playerState ? playerState.preparedSpells : [...selectedPreparedSpells];
        const cantrips = gameStarted && playerState ? playerState.knownCantrips : [...selectedCantrips];
        const spells = getUsableSpellIds(selectedClassId, level, prepared, cantrips);
        const preparedCaster = ["mago", "clerigo", "druida", "artificer", "paladin"].includes(selectedClassId);
        document.querySelector("#spellCard .section-label").textContent =
          preparedCaster ? "Conjuros preparados" : "Conjuros conocidos";
        spellSelect.replaceChildren();
        for (const id of spells) {
          const option = document.createElement("option");
          option.value = id;
          const spell = SPELLS[id];
          option.textContent = `${getSpellLevel(spell) === 0 ? "Truco" : `Nivel ${getSpellLevel(spell)}`} · ${spell.name}${spell.source ? ` (${spell.source})` : ""}`;
          spellSelect.append(option);
        }
        spellSelect.disabled = spells.length === 0;
        updateSpellDescription();
        updateSpellPreview();
      }

      function updateSpellDescription() {
        const spell = SPELLS[document.getElementById("spellSelect").value];
        document.getElementById("spellDescription").textContent = spell
          ? `${spell.description}${spell.source ? " Regla resumida del SRD 5.1." : ""}`
          : "Esta clase no tiene conjuros preparados.";
      }

      function updateSpellTargetOptions(spell) {
        const select = document.getElementById("spellTargetSelect");
        const needsTarget = spellRequiresTarget(spell);
        const previousValue = select.value;
        select.replaceChildren();
        if (!needsTarget) return [];

        const targets = [...enemies.values()].filter(enemy => {
          const distance = distanceBetween(playerPosition, enemy);
          const tile = dungeonEl.children[enemy.y * W + enemy.x];
          return isEnemyAlive(enemy) &&
            canPlayerDetectEnemy(enemy) &&
            distance <= (spell.range || 0) &&
            tile && !tile.classList.contains("unseen");
        });
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = targets.length ? "Selecciona criatura" : "No hay criaturas al alcance";
        select.append(placeholder);
        for (const enemy of targets) {
          const option = document.createElement("option");
          option.value = `${enemy.x},${enemy.y}`;
          option.textContent = `${enemy.name} · ${distanceBetween(playerPosition, enemy) * 5} pies`;
          select.append(option);
        }
        select.disabled = targets.length === 0;
        const currentTarget = activeEnemy && targets.includes(activeEnemy)
          ? `${activeEnemy.x},${activeEnemy.y}`
          : "";
        const preferredValue = targets.some(enemy => `${enemy.x},${enemy.y}` === previousValue)
          ? previousValue
          : currentTarget || (targets[0] ? `${targets[0].x},${targets[0].y}` : "");
        select.value = preferredValue;
        return targets;
      }

      function getSpellAreaCoordinates(spell, target = activeEnemy) {
        if (!target) return [];
        if (spell.shape) {
          const directionX = Math.sign(target.x - playerPosition.x);
          const directionY = Math.sign(target.y - playerPosition.y);
          const diagonal = directionX !== 0 && directionY !== 0;
          if (spell.shape === "line") {
            return Array.from({ length: 6 }, (_, index) => ({
              x: playerPosition.x + directionX * (index + 1),
              y: playerPosition.y + directionY * (index + 1)
            }));
          }
          const maxForward = diagonal ? 6 : 3;
          const cells = [];
          for (let offsetY = -6; offsetY <= 6; offsetY++) {
            for (let offsetX = -6; offsetX <= 6; offsetX++) {
              const forward = offsetX * directionX + offsetY * directionY;
              const cross = Math.abs(offsetX * directionY - offsetY * directionX);
              const inArea = spell.shape === "cone"
                ? cross <= Math.floor(forward / 2)
                : cross <= (diagonal ? 2 : 1);
              if (forward > 0 && forward <= maxForward && inArea) {
                cells.push({ x: playerPosition.x + offsetX, y: playerPosition.y + offsetY });
              }
            }
          }
          return cells;
        }
        if (spell.radius > 0) {
          const cells = [];
          for (let y = target.y - spell.radius; y <= target.y + spell.radius; y++) {
            for (let x = target.x - spell.radius; x <= target.x + spell.radius; x++) {
              if (Math.max(Math.abs(x - playerPosition.x), Math.abs(y - playerPosition.y)) <= spell.range) {
                cells.push({ x, y });
              }
            }
          }
          return cells;
        }
        return [];
      }

      function getSpellTargets(spell, target = activeEnemy) {
        if (!target) return [];
        if (spell.shape || spell.radius > 0) {
          const area = new Set(getSpellAreaCoordinates(spell, target).map(cell => `${cell.x},${cell.y}`));
          return [...enemies.values()].filter(enemy => area.has(`${enemy.x},${enemy.y}`));
        }
        return [target];
      }

      function updateSpellPreview() {
        dungeonEl.querySelectorAll(".spell-target").forEach(tile => tile.classList.remove("spell-target"));
        const spell = SPELLS[document.getElementById("spellSelect").value];
        if (!spell || (!spell.radius && !spell.shape)) return;
        const target = enemies.get(document.getElementById("spellTargetSelect").value) || activeEnemy;
        if (!target) return;
        for (const cell of getSpellAreaCoordinates(spell, target)) {
          if (cell.x < 0 || cell.x >= W || cell.y < 0 || cell.y >= H) continue;
          dungeonEl.children[cell.y * W + cell.x].classList.add("spell-target");
        }
      }

      function updateWildShape() {
        const panel = document.getElementById("wildShapeCard");
        const isDruid = selectedClassId === "druida";
        panel.hidden = !isDruid;
        const select = document.getElementById("wildShapeSelect");
        if (!select.options.length) {
          for (const [id, shape] of Object.entries(WILD_SHAPES)) {
            const option = document.createElement("option");
            option.value = id;
            option.textContent = shape.name;
            select.append(option);
          }
        }
        const shape = WILD_SHAPES[select.value];
        const unlocked = playerState && playerState.level >= 2;
        const transformed = playerState && playerState.form;
        const transformButton = document.getElementById("transformButton");
        transformButton.hidden = !isDruid;
        document.getElementById("wildShapeDescription").textContent = !unlocked
          ? "Se desbloquea en nivel 2. Cada forma tiene su propia reserva de vida."
          : transformed
            ? `${shape.description} Te quedan ${playerState.wildShapeUses} usos.`
            : `${shape.description} Usos restantes: ${playerState.wildShapeUses}.`;
        select.disabled = !unlocked || Boolean(transformed) || Boolean(activeEnemy);
        transformButton.disabled =
          !gameStarted || !unlocked || Boolean(activeEnemy) || (!transformed && playerState.wildShapeUses <= 0);
        transformButton.textContent = transformed ? "Volver a forma normal · T" : "Transformarse · T";
      }

      function awardExperience(amount) {
        playerState.xp += amount;
        const levels = [];
        while (playerState.xp >= playerState.xpNext) {
          playerState.xp -= playerState.xpNext;
          const previousLevel = playerState.level;
          playerState.level++;
          if (selectedClassId === "barbaro") {
            const previousRageLimit = getBarbarianRageLimit(previousLevel);
            const nextRageLimit = getBarbarianRageLimit(playerState.level);
            playerState.rageUses = nextRageLimit === Infinity
              ? Infinity
              : Math.min(nextRageLimit, playerState.rageUses + nextRageLimit - previousRageLimit);
          }
          playerState.xpNext = playerState.level * 100;
          const profile = CLASSES[selectedClassId];
          const constitutionModifier = abilityModifier(playerState.attributes.con);
          const dieValue = playerState.hitPointMethod === "roll" ? rollDie(profile.hitDie) : averageHitDie(profile.hitDie);
          const racialHitPoints = RACES[playerState.raceId].hpPerLevel || 0;
          const hitPointGain = Math.max(1, dieValue + constitutionModifier) + racialHitPoints;
          playerState.maxHp += hitPointGain;
          playerState.hp += hitPointGain;
          const previousSlots = playerState.spellSlotsByLevel || [playerState.spellSlots];
          const previousCharges = playerState.spellChargesByLevel || [playerState.spellCharges];
          playerState.spellSlotsByLevel = getSpellSlotsByLevel(selectedClassId, playerState.level, playerState.spells);
          playerState.spellChargesByLevel = playerState.spellSlotsByLevel.map((slots, index) =>
            Math.min(slots, (previousCharges[index] || 0) + Math.max(0, slots - (previousSlots[index] || 0)))
          );
          playerState.spellSlots = playerState.spellSlotsByLevel.reduce((total, slots) => total + slots, 0);
          playerState.spellCharges = playerState.spellChargesByLevel.reduce((total, charges) => total + charges, 0);
          const maxSpellLevel = getMaxSpellLevel(selectedClassId, playerState.level);
          const availablePrepared = playerState.spells.filter(id =>
            getSpellLevel(SPELLS[id]) > 0 && getSpellLevel(SPELLS[id]) <= maxSpellLevel
          );
          const preparedLimit = getPreparedSpellLimit(selectedClassId, playerState.level, playerState.attributes, playerState.spells);
          const prepared = availablePrepared.filter(id => playerState.preparedSpells.includes(id));
          for (const id of availablePrepared) {
            if (prepared.length >= preparedLimit) break;
            if (!prepared.includes(id)) prepared.push(id);
          }
          playerState.preparedSpells = prepared;
          selectedPreparedSpells = new Set(prepared);
          selectedCantrips = new Set(playerState.knownCantrips || []);
          normalizeKnownCantrips(selectedClassId, playerState.level, true);
          playerState.knownCantrips = [...selectedCantrips];
          const levelUp = {
            level: playerState.level,
            hitDie: profile.hitDie,
            dieValue,
            constitutionModifier,
            racialHitPoints,
            hitPointGain,
            rolled: playerState.hitPointMethod === "roll"
          };
          levels.push(levelUp);
          if (levelUp.rolled) {
            const rawHitPoints = levelUp.dieValue + levelUp.constitutionModifier;
            const minimumNote = rawHitPoints < 1 ? " (mínimo 1)" : "";
            const racialBonus = levelUp.racialHitPoints ? ` + ${levelUp.racialHitPoints} PV racial` : "";
            document.getElementById("diceResult").textContent =
              `PV nivel ${levelUp.level}: d${levelUp.hitDie} (${levelUp.dieValue}) ${formatModifier(levelUp.constitutionModifier)} CON${minimumNote}${racialBonus} = +${levelUp.hitPointGain}`;
          }
        }
        if (levels.length) {
          renderPreparedSpellPicker();
          updateSpellOptions();
        }
        return levels;
      }

      function formatLevelUpSummary(levels) {
        return levels.map(level => {
          const method = level.rolled
            ? `d${level.hitDie} (${level.dieValue})`
            : `promedio d${level.hitDie} (${level.dieValue})`;
          const racialBonus = level.racialHitPoints ? ` + ${level.racialHitPoints} PV racial` : "";
          return `Nivel ${level.level}: ${method} ${formatModifier(level.constitutionModifier)} CON${racialBonus} = +${level.hitPointGain} PV`;
        }).join("; ");
      }

      function applyPlayerDamage(amount, damageType = "physical") {
        const rageResistance = playerState.rageActive &&
          (damageType === "physical" ||
            (playerState.barbarianPathId === "totem" &&
              playerState.totemSpirit === "bear" &&
              damageType !== "psychic"));
        const wildMagicResistance = playerState.wildMagicResistanceTurns > 0;
        const resisted = playerState.resistances.includes(damageType) || rageResistance || wildMagicResistance;
        const appliedDamage = resisted ? Math.floor(amount / 2) : amount;
        let remaining = appliedDamage;
        const absorbedBySpell = Math.min(playerState.temporarySpellHp || 0, remaining);
        playerState.temporarySpellHp = Math.max(0, (playerState.temporarySpellHp || 0) - absorbedBySpell);
        remaining -= absorbedBySpell;
        if (playerState.form) {
          const absorbed = Math.min(playerState.formHp, remaining);
          playerState.formHp -= absorbed;
          remaining -= absorbed;
          if (playerState.formHp <= 0) {
            playerState.form = null;
            playerState.formHp = 0;
          }
        }
        if (remaining > 0) playerState.hp = Math.max(0, playerState.hp - remaining);
        if (appliedDamage > 0 && playerState.rageActive) playerState.rageActivityThisTurn = true;
        return { appliedDamage, resisted, rageResistance, wildMagicResistance, absorbedBySpell };
      }

      function rollBarbarianWildMagic(canRepeat = true) {
        if (!playerState || playerState.barbarianPathId !== "wildMagic" || playerState.level < 3) return "";
        const roll = rollDie(100);
        showDiceRoll("Magia Salvaje · d100", 100, roll);
        const effect = BARBARIAN_WILD_MAGIC.find(entry => roll >= entry.min && roll <= entry.max);
        if (!effect) throw new Error(`No hay un resultado de Magia Salvaje para ${roll}.`);
        playerState.wildMagicRolls = (playerState.wildMagicRolls || 0) + 1;
        playerState.wildMagicEffect = effect.name;
        let result = `Magia Salvaje ${String(roll).padStart(2, "0")}: ${effect.name}. ${effect.description}`;
        if (effect.name === "Apoteosis Arcana") {
          playerState.wildMagicMaxDamageTurns = 10;
          playerState.wildMagicAdvantageTurns = 10;
        } else if (effect.name === "Implosión del Alma") {
          const damage = rollDicePool("Implosión del alma", 10, 10).total;
          const saveRoll = rollDie(20);
          const dc = 18;
          const saveTotal = showDiceRoll(
            "Salvación de Constitución · Magia Salvaje",
            20,
            saveRoll,
            abilityModifier(playerState.attributes.con) + PROFICIENCY_BONUS_BY_LEVEL(playerState.level)
          );
          const received = saveTotal >= dc ? Math.floor(damage / 2) : damage;
          applyPlayerDamage(received, "force");
          result += ` Recibes ${received} de daño de fuerza${saveTotal >= dc ? " (salvación exitosa)" : ""}.`;
          if (playerState.hp <= 0) {
            endAdventure(false, result);
            return result;
          }
        } else if (effect.name === "Avatar del Caos") {
          playerState.wildMagicResistanceTurns = 10;
        } else if (effect.name === "Ruleta del Infinito" && canRepeat) {
          const additionalResults = [];
          while (additionalResults.length < 2 && gameStarted) {
            const additionalResult = rollBarbarianWildMagic(false);
            if (!gameStarted) break;
            if (playerState.wildMagicEffect !== "Ruleta del Infinito") {
              additionalResults.push(additionalResult);
            }
          }
          if (additionalResults.length) result += ` Resultados adicionales: ${additionalResults.join("; ")}`;
        }
        return result;
      }

      function useBarbarianRage() {
        if (!gameStarted || !playerState || selectedClassId !== "barbaro" || !isPlayerTurn()) return;
        if (isWearingHeavyArmor()) {
          setMessage("No puedes entrar en Ira mientras llevas armadura pesada.");
          return;
        }
        if (!canUsePlayerResource("bonusAction")) {
          setMessage("Ya usaste tu acción adicional este turno.");
          return;
        }
        if (playerState.rageActive) {
          playerState.rageActive = false;
          playerState.rageTurnsRemaining = 0;
          consumePlayerResource("bonusAction", "Terminas tu Ira.");
          completePlayerAction("Terminas tu Ira.");
          return;
        }
        if (playerState.rageUses <= 0) {
          setMessage("No te quedan usos de Ira; recupéralos en un descanso largo.");
          return;
        }
        if (combatState && !consumePlayerResource("bonusAction", "Entras en Ira.")) return;
        playerState.rageUses--;
        playerState.rageActive = true;
        playerState.rageTurnsRemaining = playerState.level >= 15 ? Infinity : 10;
        playerState.rageActivityThisTurn = false;
        const pounceDistance = playerState.level >= 7 && combatState && combatState.playerResources
          ? Math.floor(combatState.playerResources.baseMovement / 2)
          : 0;
        if (pounceDistance) combatState.playerResources.movement += pounceDistance;
        const surge = rollBarbarianWildMagic();
        if (!gameStarted) return;
        const pounceMessage = pounceDistance ? ` Salto instintivo: puedes moverte ${pounceDistance} casillas adicionales.` : "";
        const message = `Entras en Ira (${getBarbarianRageDamage(playerState.level)} de daño adicional; resistencia física).${pounceMessage}${surge ? ` ${surge}` : ""}`;
        setMessage(message);
        updateHUD();
      }

      function prepareRecklessAttack() {
        if (!gameStarted || !playerState || selectedClassId !== "barbaro" ||
            playerState.level < 2 || !isPlayerTurn() || !canUsePlayerResource("action")) return;
        playerState.recklessAttackPending = !playerState.recklessAttackPending;
        setMessage(playerState.recklessAttackPending
          ? "Tu próximo ataque cuerpo a cuerpo con Fuerza tendrá ventaja; los ataques contra ti tendrán ventaja hasta tu siguiente turno."
          : "Cancelas el Ataque imprudente preparado.");
        updateHUD();
      }

      function rollEnemySavingThrow(target, ability) {
        const bonus = target.savingThrows[ability] || 0;
        const roll = rollDie(20);
        return showDiceRoll(`${target.name}: salvación ${ABILITY_LABELS[ability]}`, 20, roll, bonus);
      }

      function defeatEnemy(enemy, moveIntoCell) {
        const key = `${enemy.x},${enemy.y}`;
        enemies.delete(key);
        if (playerState.markedEnemy === key) playerState.markedEnemy = null;
        if (playerState.trueStrikeTarget === enemy) playerState.trueStrikeTarget = null;
        const tile = dungeonEl.children[enemy.y * W + enemy.x];
        tile.dataset.type = "";
        delete tile.dataset.label;
        tile.removeAttribute("title");
        tile.removeAttribute("aria-label");
        tile.classList.remove("special", enemy.type, "enemy-hidden");
        const enemyMarker = tile.querySelector(".enemy-marker");
        if (enemyMarker) enemyMarker.remove();
        const icon = Array.from(tile.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
        if (icon) icon.textContent = "";
        if (activeEnemy === enemy) activeEnemy = null;
        const gold = enemy.type.startsWith("goblin") && !enemy.goldLooted ? rollDie(6) : 0;
        if (gold) playerState.gold += gold;
        const levels = awardExperience(enemy.xp);
        encounterRewards.xp += enemy.xp;
        encounterRewards.gold += gold;
        encounterRewards.levels.push(...levels);
        if (moveIntoCell) {
          playerPosition = { x: enemy.x, y: enemy.y };
          renderPlayer();
        }
        return { levels, victory: enemy.type === "boss", gold };
      }

      function setMessage(message) {
        document.getElementById("gameMessage").textContent = message;
        setDiceOutcomeForPending(message);
      }

      function setDiceOutcomeForPending(message) {
        if (!pendingDicePresentations.length) return;
        const presentation = pendingDicePresentations[pendingDicePresentations.length - 1];
        pendingDicePresentations.length = 0;
        presentation.outcome = message;
        renderDiceOutcome();
      }

      function isPlayerTurn() {
        return !combatState || Boolean(
          combatState.order[combatState.turnIndex] &&
          combatState.order[combatState.turnIndex].kind === "player"
        );
      }

      function isEnemyAlive(enemy) {
        return enemies.get(`${enemy.x},${enemy.y}`) === enemy;
      }

      function createInitiativeEntry(kind, actor) {
        const dexterityModifier = kind === "player"
          ? abilityModifier(playerState.attributes.dex)
          : actor.dexterityModifier || 0;
        const name = kind === "player" ? playerState.name : actor.name;
        const firstRoll = rollDie(20);
        const feralInstinct = kind === "player" &&
          selectedClassId === "barbaro" &&
          playerState.level >= 7;
        const secondRoll = feralInstinct ? rollDie(20) : firstRoll;
        const natural = feralInstinct ? Math.max(firstRoll, secondRoll) : firstRoll;
        const initiative = showDiceRoll(
          `${name}: iniciativa${feralInstinct ? " (ventaja)" : ""}`,
          20,
          natural,
          dexterityModifier,
          feralInstinct ? [firstRoll, secondRoll] : [firstRoll]
        );
        setDiceOutcomeForPending(`${name} obtiene iniciativa ${initiative}.`);
        return { kind, actor, name, initiative };
      }

      function combatantsSeeingPlayer() {
        if (!gameStarted || !playerState) return [];
        return [...enemies.values()].filter(enemy =>
          distanceBetween(playerPosition, enemy) <= 12 &&
          hasLineOfSight(playerPosition.x, playerPosition.y, enemy.x, enemy.y) &&
          canEnemyDetectPlayer(enemy)
        );
      }

      function selectNearestEnemy() {
        const combatEnemies = combatState
          ? combatState.order
            .filter(entry => entry.kind === "enemy" &&
              isEnemyAlive(entry.actor) &&
              canPlayerDetectEnemy(entry.actor) &&
              canPlayerSeeEnemy(entry.actor))
            .map(entry => entry.actor)
          : [...enemies.values()].filter(enemy => canPlayerDetectEnemy(enemy) && canPlayerSeeEnemy(enemy));
        if (!combatEnemies.length) {
          activeEnemy = null;
          return;
        }
        activeEnemy = combatEnemies.sort((first, second) =>
          distanceBetween(playerPosition, first) - distanceBetween(playerPosition, second)
        )[0];
      }

      function addCombatants(newEnemies, options = {}) {
        if (!combatState) {
          const surprisedEnemies = new Set(options.surprisedEnemies || []);
          const enemyEntries = newEnemies.map(enemy => {
            enemy.surprised = surprisedEnemies.has(enemy);
            enemy.hasTakenTurn = false;
            enemy.reactionAvailable = !enemy.surprised;
            return createInitiativeEntry("enemy", enemy);
          });
          const entries = [
            createInitiativeEntry("player", playerState),
            ...enemyEntries
          ];
          entries.sort((first, second) =>
            second.initiative - first.initiative ||
            (first.kind === "player" ? -1 : second.kind === "player" ? 1 : 0)
          );
          const playerIndex = entries.findIndex(entry => entry.kind === "player");
          combatState = {
            round: 1,
            turnIndex: options.playerStarts ? playerIndex : 0,
            order: entries,
            playerResources: null
          };
          resetPlayerTurnResources();
          selectNearestEnemy();
          const openingMessage = options.playerStarts
            ? `¡Atacas desde el sigilo! Empieza el combate. Iniciativa: ${entries.map(entry => `${entry.name} ${entry.initiative}`).join(" · ")}.`
            : `¡Te han descubierto! Empieza el combate. Iniciativa: ${entries.map(entry => `${entry.name} ${entry.initiative}`).join(" · ")}.`;
          resolveCombatTurns([openingMessage]);
          return;
        }

        const alreadyInCombat = new Set(
          combatState.order.filter(entry => entry.kind === "enemy").map(entry => entry.actor)
        );
        const currentEntry = combatState.order[combatState.turnIndex];
        for (const enemy of newEnemies) {
          if (alreadyInCombat.has(enemy)) continue;
          enemy.surprised = false;
          enemy.hasTakenTurn = false;
          combatState.order.push(createInitiativeEntry("enemy", enemy));
          alreadyInCombat.add(enemy);
        }
        combatState.order.sort((first, second) =>
          second.initiative - first.initiative ||
          (first.kind === "player" ? -1 : second.kind === "player" ? 1 : 0)
        );
        combatState.turnIndex = combatState.order.indexOf(currentEntry);
        selectNearestEnemy();
        updateHUD();
      }

      function checkForEnemyDetection() {
        const spotted = combatantsSeeingPlayer();
        if (!combatState) {
          if (spotted.length) addCombatants(spotted);
          return false;
        }
        if (playerState.stealthed) {
          if (spotted.length) addCombatants(spotted);
          if (activeEnemy && !canPlayerDetectEnemy(activeEnemy)) activeEnemy = null;
          return false;
        }
        if (!spotted.length) {
          combatState = null;
          activeEnemy = null;
          resetEncounterRewards();
          return true;
        }

        const previousOrder = combatState.order;
        const currentEntry = previousOrder[combatState.turnIndex];
        const visibleEnemies = new Set(spotted);
        const visibleOrder = previousOrder.filter(entry =>
          entry.kind === "player" ||
          (visibleEnemies.has(entry.actor) && isEnemyAlive(entry.actor))
        );
        if (!visibleOrder.includes(currentEntry)) {
          const currentIndex = previousOrder.indexOf(currentEntry);
          const nextEntry = previousOrder
            .slice(currentIndex + 1)
            .concat(previousOrder.slice(0, currentIndex + 1))
            .find(entry => visibleOrder.includes(entry));
          combatState.turnIndex = visibleOrder.indexOf(nextEntry);
        } else {
          combatState.turnIndex = visibleOrder.indexOf(currentEntry);
        }
        combatState.order = visibleOrder;
        addCombatants(spotted);
        return false;
      }

      function ensureCombatStartedForAction(target, playerStarts = false, surprisedEnemies = []) {
        if (combatState) return true;
        const spotted = combatantsSeeingPlayer();
        addCombatants([...new Set([...spotted, target])], { playerStarts, surprisedEnemies });
        return gameStarted && isPlayerTurn();
      }

      function startCombatAfterStealthAttack(target, surprisedEnemies) {
        const combatTarget = isEnemyAlive(target)
          ? target
          : combatantsSeeingPlayer().sort((first, second) =>
            distanceBetween(playerPosition, first) - distanceBetween(playerPosition, second)
          )[0];
        if (!combatTarget) {
          activeEnemy = null;
          if (encounterRewards.xp || encounterRewards.gold) {
            queueCombatVictoryAnnouncement(
              "¡Enemigo derrotado!",
              "Has acabado con el enemigo antes de que empezara el combate."
            );
            resetEncounterRewards();
          }
          updateHUD();
          return;
        }
        activeEnemy = combatTarget;
        ensureCombatStartedForAction(
          combatTarget,
          true,
          surprisedEnemies.filter(isEnemyAlive)
        );
      }

      function combatHasLivingEnemies() {
        return combatState && combatState.order.some(entry =>
          entry.kind === "enemy" && isEnemyAlive(entry.actor)
        );
      }

      function advanceCombatIndex() {
        combatState.turnIndex++;
        if (combatState.turnIndex >= combatState.order.length) {
          combatState.turnIndex = 0;
          combatState.round++;
        }
      }
      function finishPlayerTurn(message) {
        if (!combatState) {
          setMessage(message);
          updateHUD();
          return;
        }
        if (!isPlayerTurn()) return;
        playerState.recklessAttackPending = false;
        if (!combatHasLivingEnemies()) {
          combatState = null;
          activeEnemy = null;
          setMessage(`${message} El combate termina.`);
          updateHUD();
          queueCombatVictoryAnnouncement();
          resetEncounterRewards();
          return;
        }
        if (playerState.shillelaghTurns > 0) {
          playerState.shillelaghTurns--;
          if (playerState.shillelaghTurns === 0) message += " Shillelagh termina.";
        }
        if (playerState.rageActive) {
          if (playerState.level < 15 && !playerState.rageActivityThisTurn) {
            playerState.rageActive = false;
            playerState.rageTurnsRemaining = 0;
            message += " Tu Ira termina al no haber atacado ni recibido daño.";
          } else if (playerState.rageTurnsRemaining !== Infinity) {
            playerState.rageTurnsRemaining--;
            playerState.rageActivityThisTurn = false;
            if (playerState.rageTurnsRemaining <= 0) {
              playerState.rageActive = false;
              message += " Tu Ira termina.";
            }
          }
        }
        if (playerState.wildMagicMaxDamageTurns > 0) playerState.wildMagicMaxDamageTurns--;
        if (playerState.wildMagicAdvantageTurns > 0) playerState.wildMagicAdvantageTurns--;
        if (playerState.wildMagicResistanceTurns > 0) playerState.wildMagicResistanceTurns--;
        if (combatState.playerResources) combatState.playerResources.disengaging = false;
        setMessage(message);
        advanceCombatIndex();
        resolveCombatTurns([message]);
      }

      function completePlayerAction(message) {
        let wonEncounter = false;
        if (combatState && !combatHasLivingEnemies()) {
          combatState = null;
          activeEnemy = null;
          message += " ¡Victoria! Has vencido el combate.";
          wonEncounter = true;
        }
        setMessage(message);
        updateHUD();
        if (wonEncounter) {
          queueCombatVictoryAnnouncement();
          resetEncounterRewards();
        }
      }

      function resolveCombatTurns(initialMessages = []) {
        const messages = [...initialMessages];
        let safety = 0;
        let enemyActionIndex = 0;
        while (combatState && safety++ < 100) {
          if (!combatHasLivingEnemies()) {
            combatState = null;
            activeEnemy = null;
            messages.push("El combate termina: no quedan enemigos en este encuentro.");
            break;
          }
          const entry = combatState.order[combatState.turnIndex];
          if (entry.kind === "player") {
            resetPlayerTurnResources();
            if (!activeEnemy || !isEnemyAlive(activeEnemy)) selectNearestEnemy();
            messages.push(`${playerState.name}, es tu turno.`);
            break;
          }
          if (isEnemyAlive(entry.actor)) {
            entry.actor.hasTakenTurn = true;
            entry.actor.reactionAvailable = true;
            const actionMessage = takeEnemyTurn(entry.actor, enemyActionIndex * 160);
            enemyActionIndex++;
            if (actionMessage) {
              messages.push(actionMessage);
              setDiceOutcomeForPending(actionMessage);
            }
            if (!gameStarted) return;
          }
          if (combatState && combatState.order[combatState.turnIndex] === entry) {
            advanceCombatIndex();
          }
        }
        if (messages.length) setMessage(messages.join(" "));
        updateHUD();
      }

      function triggerReadiedAttack(enemy) {
        const resources = getPlayerTurnResources();
        if (!playerState.readiedAttack || !resources || !resources.reaction || !isEnemyAlive(enemy)) return "";
        const weaponId = getEquippedWeaponId(playerState);
        const weapon = weaponId ? GEAR_ITEMS[weaponId] : null;
        const range = weapon && weapon.range ? weapon.longRange || weapon.range : 1;
        if (distanceBetween(playerPosition, enemy) > range ||
            weapon && weapon.ammunition && playerState.ammunition[weapon.ammunition] <= 0) return "";

        playerState.readiedAttack = false;
        resources.reaction = false;
        const result = resolvePlayerWeaponAttack(enemy, false, {
          opportunity: true,
          weaponId,
          unarmed: !weaponId
        });
        if (result.victory) endAdventure(true, result.message);
        return result.message;
      }

      function tryEnemyHide(enemy) {
        if (enemy.canHide === false || enemy.hidden || enemy.grappled || enemy.prone ||
            distanceBetween(playerPosition, enemy) <= 1 || canPlayerSeeEnemy(enemy)) return "";
        const passivePerception = getPlayerPassivePerception();
        const total = showDiceRoll(`${enemy.name}: Sigilo`, 20, rollDie(20), enemy.stealthBonus || 0);
        if (total < passivePerception) return "";
        enemy.hidden = true;
        enemy.stealthCheck = total;
        if (activeEnemy === enemy) activeEnemy = null;
        updateVisibility();
        return `${enemy.name} se esconde (Sigilo ${total} contra Percepción pasiva ${passivePerception}).`;
      }

      function revealEnemy(enemy) {
        if (!enemy.hidden) return;
        enemy.hidden = false;
        enemy.stealthCheck = 0;
        updateVisibility();
      }

      function takeEnemyTurn(enemy, animationDelay = 0) {
        if (enemy.surprised) {
          enemy.surprised = false;
          enemy.reactionAvailable = true;
          return `${enemy.name} está sorprendido y pierde su primer turno.`;
        }
        if (playerState.stealthed && !canEnemyDetectPlayer(enemy)) {
          const hideMessage = tryEnemyHide(enemy);
          return hideMessage || `${enemy.name} busca señales de tu presencia.`;
        }
        if (enemy.spellSkipTurn) {
          enemy.spellSkipTurn = false;
          return `${enemy.name} pierde su turno por el efecto de un conjuro.`;
        }
        const readiedMessage = triggerReadiedAttack(enemy);
        if (!gameStarted || !isEnemyAlive(enemy)) return readiedMessage;
        if (enemy.prone) {
          enemy.prone = false;
          return `${readiedMessage}${readiedMessage ? " " : ""}${enemy.name} se levanta del suelo.`;
        }
        if (enemy.grappled) {
          const escapeModifier = abilityModifier(enemy.strength || 10);
          const escape = showDiceRoll(`${enemy.name}: escapar del agarre`, 20, rollDie(20), escapeModifier);
          const dc = enemy.grappleDc || 10;
          if (escape >= dc) {
            enemy.grappled = false;
            delete enemy.grappleDc;
            return `${readiedMessage}${readiedMessage ? " " : ""}${enemy.name} escapa de tu agarre (${escape} contra CD ${dc}).`;
          }
          return `${readiedMessage}${readiedMessage ? " " : ""}${enemy.name} no logra escapar de tu agarre (${escape} contra CD ${dc}).`;
        }
        const hideMessage = tryEnemyHide(enemy);
        if (hideMessage) return hideMessage;
        if (enemy.type === "goblin") {
          const distance = distanceBetween(playerPosition, enemy);
          if (distance <= 1) {
            const attackMessage = enemy.hasScimitar
              ? enemyMeleeAttack(enemy)
              : enemy.hasShortbow ? enemyShortbowAttack(enemy, false, true) : `${enemy.name} no tiene armas para atacar.`;
            if (!gameStarted || !isEnemyAlive(enemy)) return attackMessage;
            const retreated = moveGoblinAwayFromPlayer(enemy, Math.floor((enemy.speed || 30) / 5), animationDelay);
            return `${attackMessage} ${retreated
              ? `${enemy.name} usa Huida Veloz para destrabarse y alejarse.`
              : `${enemy.name} usa Huida Veloz para destrabarse, pero no encuentra espacio para alejarse.`}`;
          }

          if (enemy.hasShortbow && distance <= 64 && hasLineOfSight(enemy.x, enemy.y, playerPosition.x, playerPosition.y)) {
            return enemyShortbowAttack(enemy, distance > 16);
          }
          const moved = moveEnemyTowardPlayer(enemy, animationDelay);
          if (!moved) return `${enemy.name} no encuentra un camino hacia ti.`;
          if (distanceBetween(playerPosition, enemy) <= 1 && enemy.hasScimitar) return enemyMeleeAttack(enemy);
          return `${enemy.name} avanza para acercarse${enemy.hasShortbow ? " y no tiene línea de tiro con su arco" : ""}.`;
        }

        const distance = distanceBetween(playerPosition, enemy);
        if (distance > 1) {
          const moved = moveEnemyTowardPlayer(enemy, animationDelay);
          if (!moved) return `${enemy.name} no encuentra un camino hacia ti.`;
          checkForEnemyDetection();
          if (distanceBetween(playerPosition, enemy) > 1) return `${enemy.name} avanza por la mazmorra.`;
        }
        return enemyMeleeAttack(enemy);
      }

      function enemyMeleeAttack(enemy) {
        const weaponName = enemy.type === "boss" ? "golpe" : "cimitarra";
        const damageDie = enemy.damageDie || 6;
        const disadvantaged = Boolean(enemy.spellAttackDisadvantage);
        const firstRoll = rollDie(20);
        const hiddenAdvantage = enemy.hidden && !canPlayerDetectEnemy(enemy);
        const hasAdvantage = hiddenAdvantage || playerState.recklessDefense;
        const rollWithAdvantage = hasAdvantage && !disadvantaged;
        const rollWithDisadvantage = disadvantaged && !hasAdvantage;
        const secondRoll = rollWithAdvantage || rollWithDisadvantage ? rollDie(20) : firstRoll;
        const natural = rollWithAdvantage
          ? Math.max(firstRoll, secondRoll)
          : rollWithDisadvantage ? Math.min(firstRoll, secondRoll) : firstRoll;
        revealEnemy(enemy);
        enemy.spellAttackDisadvantage = false;
        const rollModifier = rollWithAdvantage ? " (ventaja)" : rollWithDisadvantage ? " (desventaja)" : "";
        const rolls = rollWithAdvantage || rollWithDisadvantage ? [firstRoll, secondRoll] : [firstRoll];
        const total = showDiceRoll(
          `${enemy.name}: ${weaponName}${rollModifier}`,
          20,
          natural,
          enemy.attackBonus,
          rolls,
          rollWithDisadvantage ? "menor" : "mayor"
        );
        const armorClass = getPlayerArmorClass();
        if (natural !== 20 && (natural === 1 || total < armorClass)) {
          return `${enemy.name} ataca con ${weaponName} y falla (${total} contra CA ${armorClass}).`;
        }
        return `${enemy.name} ataca con ${weaponName}. ${applyEnemyDamage(enemy, damageDie, natural)}`;
      }

      function enemyShortbowAttack(enemy, longRange, adjacent = false) {
        const firstRoll = rollDie(20);
        const disadvantaged = longRange || adjacent || Boolean(enemy.spellAttackDisadvantage);
        const hiddenAdvantage = enemy.hidden && !canPlayerDetectEnemy(enemy);
        const hasAdvantage = hiddenAdvantage || playerState.recklessDefense;
        const rollWithAdvantage = hasAdvantage && !disadvantaged;
        const rollWithDisadvantage = disadvantaged && !hasAdvantage;
        const secondRoll = rollWithAdvantage || rollWithDisadvantage ? rollDie(20) : firstRoll;
        const natural = rollWithAdvantage
          ? Math.max(firstRoll, secondRoll)
          : rollWithDisadvantage ? Math.min(firstRoll, secondRoll) : firstRoll;
        revealEnemy(enemy);
        enemy.spellAttackDisadvantage = false;
        const rollModifier = rollWithAdvantage ? " (ventaja)" : rollWithDisadvantage ? " (desventaja)" : "";
        const rolls = rollWithAdvantage || rollWithDisadvantage ? [firstRoll, secondRoll] : [firstRoll];
        const total = showDiceRoll(
          `${enemy.name}: arco corto${rollModifier}`,
          20,
          natural,
          enemy.attackBonus,
          rolls,
          rollWithDisadvantage ? "menor" : "mayor"
        );
        const armorClass = getPlayerArmorClass();
        const hit = natural === 20 || (natural !== 1 && total >= armorClass);
        if (!hit) {
          return `${enemy.name} dispara con el arco corto${rollModifier} y falla (${total} contra CA ${armorClass}).`;
        }
        return `${enemy.name} dispara con el arco corto${rollModifier}. ${applyEnemyDamage(enemy, 6, natural)}`;
      }

      function applyEnemyDamage(enemy, damageDie, natural) {
        const damageRolls = [rollDie(damageDie)];
        if (natural === 20) damageRolls.push(rollDie(damageDie));
        const damage = showDicePool("Daño recibido", damageDie, damageRolls, enemy.damageBonus || 0);
        const hadForm = Boolean(playerState.form);
        const result = applyPlayerDamage(damage, enemy.damageType || "physical");
        const damageMessage = `acierta y causa ${result.appliedDamage} de daño${result.absorbedBySpell ? ` (${result.absorbedBySpell} absorbidos por PV temporales)` : ""}${natural === 20 ? " crítico" : ""}${result.rageResistance ? " (resistencia de Ira)" : result.wildMagicResistance ? " (resistencia de Avatar del caos)" : result.resisted ? " (resistencia)" : ""}${hadForm && !playerState.form ? "; la forma animal se rompe" : ""}.`;
        if (playerState.hp <= 0) endAdventure(false, `${enemy.name} te alcanza. ${damageMessage}`);
        return damageMessage;
      }

      function endAdventure(victory, actionMessage = "") {
        gameStarted = false;
        gameOver = true;
        activeEnemy = null;
        combatState = null;
        document.getElementById("changeClassButton").textContent = "Crear otro personaje";
        document.getElementById("startGameButton").textContent = "Jugar otra vez →";
        const endingMessage = victory
          ? "¡Victoria! El Guardián ha caído y la cripta vuelve a estar en silencio."
          : "Has caído en la mazmorra. Elige una clase y vuelve a intentarlo.";
        setMessage(actionMessage ? `${actionMessage} ${endingMessage}` : endingMessage);
        updateHUD();
        if (victory) {
          queueCombatVictoryAnnouncement(
            "¡Mazmorra conquistada!",
            "El Guardián ha caído y la cripta vuelve a estar en silencio."
          );
        } else {
          showToastAfterDice("Aventura terminada.");
        }
        resetEncounterRewards();
      }

      function activateTrap(tile) {
        const key = `${tile.dataset.x},${tile.dataset.y}`;
        if (triggeredTraps.has(key)) return;
        triggeredTraps.add(key);
        knownTraps.add(key);
        tile.classList.add("activated");
        tile.classList.remove("hidden-trap");
        const icon = Array.from(tile.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
        if (icon) icon.textContent = "▲";
        else tile.insertBefore(document.createTextNode("▲"), tile.firstChild);
        tile.dataset.label = "¡Pinchos activados!";
        tile.title = tile.dataset.label;
        tile.setAttribute("aria-label", tile.title);
        const damage = playerState.trapProtection
          ? 0
          : Math.max(1, 5 - (RACES[playerState.raceId].trapReduction || 0));
        playerState.trapProtection = false;
        applyPlayerDamage(damage);
        setMessage(damage
          ? `¡Trampa! Los pinchos emergen y te hacen ${damage} de daño.`
          : "¡Trampa! Los pinchos emergen, pero Caída de pluma evita el daño.");
        showToast("¡Clac! Los pinchos emergen del suelo.");
        updateHUD();
        if (playerState.hp <= 0) endAdventure(false);
      }

      function getTileAt(x, y) {
        return x < 0 || x >= W || y < 0 || y >= H ? null : dungeonEl.children[y * W + x];
      }

      function hasLineOfSight(x0, y0, x1, y1) {
        let x = x0;
        let y = y0;
        const dx = Math.abs(x1 - x0);
        const dy = Math.abs(y1 - y0);
        const stepX = x0 < x1 ? 1 : -1;
        const stepY = y0 < y1 ? 1 : -1;
        let error = dx - dy;
        while (x !== x1 || y !== y1) {
          const doubledError = error * 2;
          if (doubledError > -dy) {
            error -= dy;
            x += stepX;
          }
          if (doubledError < dx) {
            error += dx;
            y += stepY;
          }
          if (x === x1 && y === y1) return true;
          const tile = getTileAt(x, y);
          if (!tile || tile.classList.contains("wall")) return false;
        }
        return true;
      }

      function canSeeTile(tile, race, hasTorch) {
        const x = Number(tile.dataset.x);
        const y = Number(tile.dataset.y);
        const distance = Math.max(Math.abs(x - playerPosition.x), Math.abs(y - playerPosition.y));
        if (distance === 0) return true;
        const darkvisionRange = Math.floor(((race && race.darkvision) || 0) / 5);
        const torchRange = hasTorch ? 8 : 0;
        const inRange = tile.dataset.dark === "true"
          ? distance <= darkvisionRange || distance <= torchRange
          : distance <= 12;
        return inRange && hasLineOfSight(playerPosition.x, playerPosition.y, x, y);
      }

      function canPlayerSeeEnemy(enemy) {
        const tile = getTileAt(enemy.x, enemy.y);
        return Boolean(tile && canSeeTile(
          tile,
          RACES[playerState.raceId],
          isTorchEquipped(playerState) || playerState.magicalLight
        ));
      }

      function investigateTrap() {
        if (!gameStarted || !isPlayerTurn()) return;
        if (!canUsePlayerResource("action")) {
          setMessage("Ya usaste tu acción este turno.");
          updateHUD();
          return;
        }
        const traps = getNearbyUndiscoveredTraps(2)
          .sort((first, second) => distanceBetween(playerPosition, first) - distanceBetween(playerPosition, second));
        if (!traps.length) {
          setMessage("No hay trampas ocultas que puedas investigar cerca.");
          updateHUD();
          return;
        }
        const target = traps[0];
        const modifier = playerSkillModifier("Investigación", "int");
        const roll = rollDie(20);
        const total = showDiceRoll("Investigación", 20, roll, modifier);
        const dc = trapDifficulties.get(target.key);
        let message;
        if (total >= dc) {
          knownTraps.add(target.key);
          message = `Descubres una trampa de pinchos (Investigación ${total} contra CD ${dc}). Quedará marcada en el mapa.`;
          updateVisibility();
        } else {
          message = `No encuentras la trampa (Investigación ${total} contra CD ${dc}).`;
        }
        if (!consumePlayerResource("action", message)) return;
        completePlayerAction(message);
      }

      function enterStealth() {
        if (!gameStarted || !playerState || !isPlayerTurn()) return;
        if (combatState && !canUsePlayerResource("action")) {
          setMessage("Ya usaste tu acción este turno.");
          updateHUD();
          return;
        }
        if (playerState.stealthed) {
          playerState.stealthed = false;
          checkForEnemyDetection();
          if (!gameStarted) return;
          if (combatState && isPlayerTurn()) consumePlayerResource("action", "Sales del sigilo.");
          completePlayerAction("Sales del sigilo.");
          return;
        }
        const modifier = playerSkillModifier("Sigilo", "dex");
        const roll = rollDie(20);
        const total = showDiceRoll("Sigilo", 20, roll, modifier);
        const { nearbyEnemies: visibleEnemies, detectedBy } = applyPlayerStealthCheck(total);
        let message = !visibleEnemies.length
          ? `Te ocultas con Sigilo ${total}; no hay enemigos que puedan verte.`
          : detectedBy.length === visibleEnemies.length
            ? `${detectedBy.map(enemy => `${enemy.name} te detecta (Percepción pasiva ${getEnemyPassivePerception(enemy)})`).join(", ")}; no consigues ocultarte con Sigilo ${total}.`
            : detectedBy.length
              ? `Te ocultas de algunos enemigos (Sigilo ${total}); ${detectedBy.map(enemy => `${enemy.name} te detecta con Percepción pasiva ${getEnemyPassivePerception(enemy)}`).join(", ")}.`
              : `Te ocultas con Sigilo ${total}; superas la Percepción pasiva de los enemigos cercanos. Puedes atacar desde el sigilo.`;
        if (!consumePlayerResource("action", message)) return;
        checkForEnemyDetection();
        completePlayerAction(message);
      }

      function pickpocketGoblin() {
        if (!gameStarted || !playerState || !playerState.stealthed || !isPlayerTurn()) return;
        if (!canUsePlayerResource("action")) {
          setMessage("Ya usaste tu acción este turno.");
          updateHUD();
          return;
        }
        const target = [...enemies.values()].find(enemy =>
          enemy.type.startsWith("goblin") &&
          !enemy.looted &&
          distanceBetween(playerPosition, enemy) <= 1
        );
        if (!target) {
          setMessage("No hay un goblin cercano al que puedas robar.");
          updateHUD();
          return;
        }
        const modifier = playerSkillModifier("Juego de manos", "dex");
        const roll = rollDie(20);
        const total = showDiceRoll("Juego de manos", 20, roll, modifier);
        if (total >= 10) {
          target.looted = true;
          const stolenItem = rollDie(3);
          let lootMessage;
          if (stolenItem === 1) {
            const gold = rollDie(6);
            playerState.gold += gold;
            target.goldLooted = true;
            lootMessage = `${gold} po`;
          } else if (stolenItem === 2) {
            playerState.inventory.push("shortbow");
            target.hasShortbow = false;
            lootMessage = "un arco corto (sin flechas)";
          } else {
            playerState.inventory.push("scimitar");
            target.hasScimitar = false;
            lootMessage = "una cimitarra";
          }
          const message = `Robas ${lootMessage} a ${target.name} (total ${total} contra CD 10).`;
          if (!consumePlayerResource("action", message)) return;
          completePlayerAction(message);
          return;
        }
        playerState.stealthed = false;
        activeEnemy = target;
        const spotted = combatantsSeeingPlayer();
        addCombatants(spotted.length ? spotted : [target]);
        if (!gameStarted) return;
        const message = `El robo falla (${total} contra CD 10) y ${target.name} te descubre.`;
        if (combatState && isPlayerTurn()) {
          if (!consumePlayerResource("action", message)) return;
          completePlayerAction(message);
        }
      }

      function usePotion() {
        if (!gameStarted || !playerState || !isPlayerTurn() || playerState.potions <= 0 || playerState.hp >= playerState.maxHp) return;
        if (!canUsePlayerResource("action")) {
          setMessage("Ya usaste tu acción este turno.");
          updateHUD();
          return;
        }
        playerState.potions--;
        const healing = rollDicePool("Poción de curación", 2, 4, 2).total;
        const restored = Math.min(healing, playerState.maxHp - playerState.hp);
        playerState.hp += restored;
        const message = `La poción restaura ${restored} PV.`;
        if (!consumePlayerResource("action", message)) return;
        completePlayerAction(message);
      }

      function useCunningAction() {
        if (!gameStarted || !combatState || !isPlayerTurn() ||
            selectedClassId !== "picaro" || playerState.level < 2) return;
        const resources = getPlayerTurnResources();
        if (!resources || !resources.bonusAction) {
          setMessage("Ya usaste tu acción adicional este turno.");
          updateHUD();
          return;
        }
        const choice = document.getElementById("bonusActionSelect").value;
        let message = "";
        if (choice === "dash") {
          resources.movement += resources.baseMovement;
          message = `Acción astuta: corres; puedes moverte ${resources.movement} casillas más este turno.`;
        } else if (choice === "disengage") {
          resources.disengaging = true;
          message = "Acción astuta: te destrabas; no provocarás ataques de oportunidad al moverte.";
        } else {
          const modifier = playerSkillModifier("Sigilo", "dex");
          const roll = rollDie(20);
          const total = showDiceRoll("Acción astuta: Sigilo", 20, roll, modifier);
          const { nearbyEnemies: visibleEnemies, detectedBy } = applyPlayerStealthCheck(total);
          message = detectedBy.length === visibleEnemies.length && visibleEnemies.length
            ? `No consigues esconderte con Acción astuta (Sigilo ${total}); los enemigos cercanos te detectan.`
            : `Te escondes con Acción astuta (Sigilo ${total}); los enemigos cercanos no superan tu prueba.`;
        }
        if (!consumePlayerResource("bonusAction", message)) return;
        completePlayerAction(message);
      }

      function playerSkillModifier(skillName, ability) {
        return abilityModifier(playerState.attributes[ability]) + getSkillProficiencyBonus(skillName);
      }

      function rollPlayerAbilityCheck(label, ability, modifier) {
        const rageAdvantage = selectedClassId === "barbaro" &&
          playerState.rageActive &&
          ability === "str";
        const firstRoll = rollDie(20);
        const secondRoll = rageAdvantage ? rollDie(20) : firstRoll;
        const natural = rageAdvantage ? Math.max(firstRoll, secondRoll) : firstRoll;
        let total = showDiceRoll(
          `${label}${rageAdvantage ? " (ventaja por Ira)" : ""}`,
          20,
          natural,
          modifier,
          rageAdvantage ? [firstRoll, secondRoll] : [firstRoll]
        );
        if (selectedClassId === "barbaro" &&
            playerState.level >= 18 &&
            ability === "str" &&
            total < playerState.attributes.str) {
          total = playerState.attributes.str;
        }
        return total;
      }

      function useDash() {
        if (!gameStarted || !playerState || !isPlayerTurn()) return;
        if (!combatState) {
          setMessage("Fuera de combate no tienes un límite de movimiento: puedes correr libremente.");
          updateHUD();
          return;
        }
        if (!canUsePlayerResource("action")) {
          setMessage("Ya usaste tu acción este turno.");
          updateHUD();
          return;
        }
        const resources = getPlayerTurnResources();
        resources.movement += resources.baseMovement;
        if (!consumePlayerResource("action", `Corres: puedes moverte ${resources.movement} casillas este turno.`)) return;
        completePlayerAction(`Corres: puedes moverte ${resources.movement} casillas este turno.`);
      }

      function useDisengage() {
        if (!gameStarted || !playerState || !isPlayerTurn()) return;
        if (!combatState) {
          setMessage("No hay combate del que destrabarse.");
          updateHUD();
          return;
        }
        if (!canUsePlayerResource("action")) {
          setMessage("Ya usaste tu acción este turno.");
          updateHUD();
          return;
        }
        getPlayerTurnResources().disengaging = true;
        if (!consumePlayerResource("action", "Te destrabas: no provocarás ataques de oportunidad al moverte.")) return;
        completePlayerAction("Te destrabas: no provocarás ataques de oportunidad al moverte.");
      }

      function useDodge() {
        if (!gameStarted || !playerState || !isPlayerTurn()) return;
        if (!combatState) {
          setMessage("Esquivar solo tiene efecto durante un combate.");
          updateHUD();
          return;
        }
        if (!canUsePlayerResource("action")) {
          setMessage("Ya usaste tu acción este turno.");
          updateHUD();
          return;
        }
        playerState.dodging = true;
        if (!consumePlayerResource("action", "Adoptas una postura defensiva: los ataques contra ti tienen desventaja hasta tu próximo turno.")) return;
        completePlayerAction("Adoptas una postura defensiva: los ataques contra ti tienen desventaja hasta tu próximo turno.");
      }

      function toggleProne() {
        if (!gameStarted || !playerState || !isPlayerTurn()) return;
        if (!playerState.prone) {
          playerState.prone = true;
          setMessage("Te tiras al suelo. Mientras estés tumbado, te arrastrarás y cada casilla cuesta el doble.");
          updateHUD();
          return;
        }
        const resources = getPlayerTurnResources();
        const standCost = resources ? Math.ceil(resources.baseMovement / 2) : 0;
        if (resources && resources.movement < standCost) {
          setMessage(`Necesitas ${standCost} casillas de movimiento para levantarte.`);
          updateHUD();
          return;
        }
        if (resources) resources.movement -= standCost;
        playerState.prone = false;
        setMessage(resources ? "Te levantas gastando la mitad de tu movimiento." : "Te levantas.");
        updateHUD();
      }

      function requireAdjacentEnemy(actionName) {
        if (!activeEnemy || distanceBetween(playerPosition, activeEnemy) > 1) {
          setMessage(`${actionName} requiere un enemigo adyacente.`);
          updateHUD();
          return null;
        }
        return activeEnemy;
      }

      function attemptGrapple() {
        if (!gameStarted || !playerState || !isPlayerTurn()) return;
        const target = requireAdjacentEnemy("Agarrar");
        if (!target) return;
        if (!ensureCombatStartedForAction(target) || !canUsePlayerResource("action")) return;
        const modifier = playerSkillModifier("Atletismo", "str");
        const total = rollPlayerAbilityCheck("Agarrar (Atletismo)", "str", modifier);
        const dc = 10 + abilityModifier(target.strength || 10);
        const success = total >= dc;
        if (success) {
          target.grappled = true;
          target.grappleDc = 8 + PROFICIENCY_BONUS_BY_LEVEL(playerState.level) + abilityModifier(playerState.attributes.str);
        }
        const message = success
          ? `Agarras a ${target.name} (${total} contra CD ${dc}). No podrá moverse hasta que escape.`
          : `${target.name} evita tu agarre (${total} contra CD ${dc}).`;
        if (!consumePlayerResource("action", message)) return;
        completePlayerAction(message);
      }

      function attemptShove() {
        if (!gameStarted || !playerState || !isPlayerTurn()) return;
        const target = requireAdjacentEnemy("Empujar");
        if (!target) return;
        if (!ensureCombatStartedForAction(target) || !canUsePlayerResource("action")) return;
        const modifier = playerSkillModifier("Atletismo", "str");
        const total = rollPlayerAbilityCheck("Empujar (Atletismo)", "str", modifier);
        const dc = 10 + abilityModifier(target.strength || 10);
        const success = total >= dc;
        if (success) target.prone = true;
        const message = success
          ? `Derribas a ${target.name} (${total} contra CD ${dc}). Tendrá que levantarse antes de actuar.`
          : `${target.name} resiste el empujón (${total} contra CD ${dc}).`;
        if (!consumePlayerResource("action", message)) return;
        completePlayerAction(message);
      }

      function prepareAttack() {
        if (!gameStarted || !playerState || !isPlayerTurn()) return;
        if (!combatState) {
          setMessage("Preparar una acción requiere estar en combate.");
          updateHUD();
          return;
        }
        if (!canUsePlayerResource("action")) {
          setMessage("Ya usaste tu acción este turno.");
          updateHUD();
          return;
        }
        playerState.readiedAttack = true;
        if (!consumePlayerResource("action", "Preparas un ataque. Usarás tu reacción contra el primer enemigo que entre a tu alcance.")) return;
        completePlayerAction("Preparas un ataque. Usarás tu reacción contra el primer enemigo que entre a tu alcance.");
      }

      function canUseTwoWeaponAttack() {
        if (!playerState || !playerState.equipment) return false;
        const main = GEAR_ITEMS[playerState.equipment.main];
        const off = GEAR_ITEMS[playerState.equipment.off];
        return Boolean(main && off && main.type === "weapon" && off.type === "weapon" &&
          (main.properties || []).includes("light") && (off.properties || []).includes("light"));
      }

      function attackWithOffhand() {
        if (!gameStarted || !playerState || !combatState || !isPlayerTurn() || !canUseTwoWeaponAttack()) return;
        const target = requireAdjacentEnemy("El ataque a dos armas");
        if (!target || !canUsePlayerResource("bonusAction")) return;
        playerState.stealthed = false;
        if (!consumePlayerResource("bonusAction", "Atacas con el arma secundaria.")) return;
        const result = resolvePlayerWeaponAttack(target, false, {
          weaponId: playerState.equipment.off,
          offhand: true
        });
        if (result.victory) {
          endAdventure(true, result.message);
          return;
        }
        completePlayerAction(result.message);
      }

      function renderPlayer(animateMove = false, dx = 0, dy = 0) {
        dungeonEl.querySelectorAll(".player-marker").forEach(marker => marker.remove());
        const tile = dungeonEl.children[playerPosition.y * W + playerPosition.x];
        if (!tile) return;
        const marker = document.createElement("span");
        marker.className = animateMove ? "player-marker step-animation" : "player-marker";
        if (animateMove) {
          marker.style.setProperty("--step-x", `${-dx * tile.clientWidth}px`);
          marker.style.setProperty("--step-y", `${-dy * tile.clientHeight}px`);
        }
        marker.textContent = playerState && playerState.form ? WILD_SHAPES[playerState.form].icon : "●";
        marker.setAttribute("aria-label", "Tu explorador");
        tile.append(marker);
        updateVisibility();
      }

      function updateVisibility() {
        const race = gameStarted && playerState ? RACES[playerState.raceId] : RACES[selectedRaceId];
        const hasTorch = gameStarted && (isTorchEquipped(playerState) || playerState.magicalLight);
        const cells = dungeonEl.children;
        for (const tile of cells) {
          const x = Number(tile.dataset.x);
          const y = Number(tile.dataset.y);
          const key = `${x},${y}`;
          const distance = Math.max(Math.abs(x - playerPosition.x), Math.abs(y - playerPosition.y));
          const inTorchLight = hasTorch && tile.dataset.dark === "true" && distance <= 8;
          const visible = canSeeTile(tile, race, hasTorch);
          const enemy = enemies.get(key);
          const enemyHidden = Boolean(enemy && !canPlayerDetectEnemy(enemy));
          tile.classList.toggle("unseen", !visible);
          tile.classList.toggle("enemy-hidden", enemyHidden);
          tile.setAttribute("aria-hidden", String(enemyHidden || !visible && !(tile.dataset.type === "trap" && knownTraps.has(`${x},${y}`))));
          tile.classList.toggle("torch-bright", inTorchLight && distance <= 4);
          tile.classList.toggle("torch-dim", inTorchLight && distance > 4);
          const groundItemMarker = tile.querySelector(".ground-item-marker");
          if (groundItemMarker) groundItemMarker.hidden = !visible;
          if (tile.dataset.type === "trap") {
            const known = knownTraps.has(key);
            tile.classList.toggle("hidden-trap", !known);
            tile.classList.toggle("known-trap", known);
            const icon = Array.from(tile.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
            const marker = known ? triggeredTraps.has(key) ? "▲" : "⌁" : "";
            if (icon) icon.textContent = marker;
            else if (marker) tile.insertBefore(document.createTextNode(marker), tile.firstChild);
            if (known && tile.dataset.label) {
              tile.title = visible || triggeredTraps.has(key) ? tile.dataset.label : "Trampa descubierta";
              tile.setAttribute("aria-label", tile.title);
            } else {
              tile.removeAttribute("title");
              tile.removeAttribute("aria-label");
            }
          } else if (enemyHidden) {
            tile.removeAttribute("title");
            tile.removeAttribute("aria-label");
          } else if (visible && tile.dataset.label) {
            tile.title = tile.dataset.label;
            tile.setAttribute("aria-label", tile.dataset.label);
          } else {
            tile.removeAttribute("title");
            tile.removeAttribute("aria-label");
          }
        }
        if (activeEnemy && (!canPlayerDetectEnemy(activeEnemy) || !canPlayerSeeEnemy(activeEnemy))) activeEnemy = null;
        if (!activeEnemy && gameStarted && playerState && playerState.stealthed) selectNearestEnemy();
      }

      function moveEnemyTowardPlayer(enemy, animationDelay = 0) {
        return moveEnemyTowardPosition(enemy, playerPosition, true, animationDelay);
      }

      function moveGoblinAwayFromPlayer(enemy, maxSteps, animationDelay = 0) {
        const startKey = `${enemy.x},${enemy.y}`;
        const queue = [{ x: enemy.x, y: enemy.y, parentKey: null, steps: 0 }];
        const visited = new Map([[startKey, queue[0]]]);
        const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        let destination = queue[0];

        for (let index = 0; index < queue.length; index++) {
          const current = queue[index];
          if (distanceBetween(playerPosition, current) > distanceBetween(playerPosition, destination) ||
              (distanceBetween(playerPosition, current) === distanceBetween(playerPosition, destination) &&
                current.steps > destination.steps)) {
            destination = current;
          }
          if (current.steps >= maxSteps) continue;
          for (const [dx, dy] of directions) {
            const x = current.x + dx;
            const y = current.y + dy;
            const key = `${x},${y}`;
            const tile = getTileAt(x, y);
            if (visited.has(key) || !tile || tile.classList.contains("wall") ||
                tile.dataset.type || enemies.has(key) ||
                (x === playerPosition.x && y === playerPosition.y)) continue;
            const next = { x, y, parentKey: `${current.x},${current.y}`, steps: current.steps + 1 };
            visited.set(key, next);
            queue.push(next);
          }
        }

        const path = [];
        let step = destination;
        while (step.parentKey) {
          path.unshift({ x: step.x, y: step.y });
          step = visited.get(step.parentKey);
        }
        for (let index = 0; index < path.length; index++) {
          if (!moveEnemyTowardPosition(enemy, path[index], false, animationDelay + index * 180, false)) {
            return index > 0;
          }
        }
        return path.length > 0;
      }

      function moveEnemyTowardPosition(enemy, targetPosition, stopAdjacent, animationDelay = 0, provokeOpportunityAttack = true) {
        if (stopAdjacent
          ? distanceBetween(targetPosition, enemy) <= 1
          : enemy.x === targetPosition.x && enemy.y === targetPosition.y) return false;
        const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        const queue = [{ x: enemy.x, y: enemy.y, firstStep: null }];
        const visited = new Set([`${enemy.x},${enemy.y}`]);
        let destination = null;
        for (let index = 0; index < queue.length && !destination; index++) {
          const current = queue[index];
          for (const [dx, dy] of directions) {
            const x = current.x + dx;
            const y = current.y + dy;
            const key = `${x},${y}`;
            if (visited.has(key)) continue;
            if (stopAdjacent && x === playerPosition.x && y === playerPosition.y) {
              destination = current.firstStep;
              break;
            }
            const tile = getTileAt(x, y);
            if (!tile || tile.classList.contains("wall") || enemies.has(key)) continue;
            if (x === targetPosition.x && y === targetPosition.y) {
              if (!tile.dataset.type) {
                destination = current.firstStep || { x, y };
                break;
              }
              continue;
            }
            if (tile.dataset.type) continue;
            visited.add(key);
            queue.push({ x, y, firstStep: current.firstStep || { x, y } });
          }
        }
        if (!destination) return false;
        if (provokeOpportunityAttack && triggerPlayerOpportunityAttack(enemy, destination)) return false;
        const oldKey = `${enemy.x},${enemy.y}`;
        const stepX = destination.x - enemy.x;
        const stepY = destination.y - enemy.y;
        const oldTile = getTileAt(enemy.x, enemy.y);
        const oldMarker = oldTile.querySelector(".enemy-marker");
        if (oldMarker) oldMarker.remove();
        const oldIcon = Array.from(oldTile.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
        if (oldIcon) oldIcon.textContent = "";
        oldTile.dataset.type = "";
        delete oldTile.dataset.label;
        oldTile.removeAttribute("title");
        oldTile.removeAttribute("aria-label");
        oldTile.classList.remove("special", enemy.type);
        enemies.delete(oldKey);
        enemy.x = destination.x;
        enemy.y = destination.y;
        const newKey = `${enemy.x},${enemy.y}`;
        const newTile = getTileAt(enemy.x, enemy.y);
        const icon = enemy.type === "boss" ? "♜" : "♟";
        newTile.dataset.type = enemy.type;
        newTile.dataset.label = enemy.name;
        newTile.title = enemy.name;
        newTile.classList.add("special", enemy.type);
        const marker = document.createElement("span");
        marker.className = "enemy-marker step-animation";
        marker.textContent = icon;
        marker.style.setProperty("--step-x", `${-stepX * newTile.clientWidth}px`);
        marker.style.setProperty("--step-y", `${-stepY * newTile.clientHeight}px`);
        marker.style.animationDelay = `${animationDelay}ms`;
        newTile.insertBefore(marker, newTile.firstChild);
        enemies.set(newKey, enemy);
        updateVisibility();
        return true;
      }

      function triggerEnemyOpportunityAttacks(from, to) {
        const resources = getPlayerTurnResources();
        if (!combatState || !resources || resources.disengaging) return "";
        const messages = [];
        for (const entry of combatState.order) {
          if (entry.kind !== "enemy" || !entry.actor.reactionAvailable || !isEnemyAlive(entry.actor)) continue;
          if (distanceBetween(from, entry.actor) > 1 || distanceBetween(to, entry.actor) <= 1) continue;
          entry.actor.reactionAvailable = false;
          messages.push(`${entry.actor.name} realiza un ataque de oportunidad. ${enemyMeleeAttack(entry.actor)}`);
          if (!gameStarted) break;
        }
        return messages.join(" ");
      }

      function movePlayer(dx, dy) {
        if (!gameStarted || !isPlayerTurn()) return;
        const wasInCombat = Boolean(combatState);
        const resources = getPlayerTurnResources();
        if (wasInCombat && resources && resources.movement <= 0) {
          setMessage("Ya agotaste tu movimiento de este turno.");
          updateHUD();
          return;
        }
        const x = playerPosition.x + dx;
        const y = playerPosition.y + dy;
        if (x < 0 || x >= W || y < 0 || y >= H) return;
        const tile = dungeonEl.children[y * W + x];
        if (!tile || tile.classList.contains("wall")) return;
        const enemy = enemies.get(`${x},${y}`);
        if (enemy) {
          if (enemy.type === "boss" && [...enemies.values()].some(item => item.type.startsWith("goblin"))) {
            setMessage("El Guardián bloquea la cámara. Derrota primero a todos los goblins.");
            showToast("Quedan goblins en la mazmorra.");
            return;
          }
          activeEnemy = enemy;
          playerState.stealthed = false;
          addCombatants(combatantsSeeingPlayer().length ? combatantsSeeingPlayer() : [enemy]);
          if (!gameStarted) return;
          setMessage(`¡${enemy.name} te corta el paso! Ataca con Espacio o usa ${CLASSES[selectedClassId].skill} con Q.`);
          updateHUD();
          return;
        }
        const previousPosition = { ...playerPosition };
        const opportunityMessage = triggerEnemyOpportunityAttacks(previousPosition, { x, y });
        if (!gameStarted) return;
        playerPosition = { x, y };
        if (wasInCombat && resources) resources.movement--;
        renderPlayer(true, dx, dy);
        let moveMessage = "Te mueves por la cripta.";
        if (opportunityMessage) moveMessage += ` ${opportunityMessage}`;
        if (tile.dataset.type === "trap") {
          playerState.stealthed = false;
          activateTrap(tile);
          if (!gameStarted) return;
          moveMessage += " Te mueves entre los pinchos.";
        }
        if (tile.dataset.type === "campfire") {
          setMessage(fireUsed ? "La fogata se ha consumido. Sigue hacia la cámara del Guardián." : "Has encontrado la fogata. Pulsa H para recuperar vida una vez.");
        } else if (tile.dataset.dark === "true" && !RACES[playerState.raceId].darkvision && !isTorchEquipped(playerState)) {
          moveMessage += " La sala está a oscuras; equipa una antorcha para verla.";
        }
        const combatEnded = checkForEnemyDetection();
        if (!gameStarted) return;
        if (combatEnded) moveMessage += " Los enemigos te pierden de vista y el combate termina.";
        if (!wasInCombat) {
          const newlyStartedResources = getPlayerTurnResources();
          if (combatState && isPlayerTurn() && newlyStartedResources) newlyStartedResources.movement--;
        }
        setMessage(moveMessage);
        updateHUD();
      }

      function resolvePlayerWeaponAttack(target, useSkill = false, options = {}) {
        const profile = CLASSES[selectedClassId];
        const form = playerState.form ? WILD_SHAPES[playerState.form] : null;
        const weaponId = options.weaponId || (options.unarmed ? "" : getEquippedWeaponId(playerState));
        const weapon = weaponId ? GEAR_ITEMS[weaponId] : null;
        if (!useSkill && weapon && weapon.ammunition) {
          if (playerState.ammunition[weapon.ammunition] <= 0) {
            return { message: `No te quedan ${weapon.ammunition === "arrows" ? "flechas" : "virotes"}.`, defeated: false, victory: false };
          }
          playerState.ammunition[weapon.ammunition]--;
        }
        const ability = form ? "str" : getWeaponAbility(weapon);
        const abilityModifierValue = form
          ? abilityModifier(form.strength)
          : abilityModifier(playerState.attributes[ability]);
        const proficient = form || !weapon || isWeaponProficient(weapon);
        const attackBonus = abilityModifierValue +
          (proficient ? PROFICIENCY_BONUS_BY_LEVEL(playerState.level) : 0) +
          (useSkill ? 1 : 0);
        const ranged = !options.unarmed && (weapon && (weapon.properties || []).includes("ranged"));
        const rageMeleeAttack = selectedClassId === "barbaro" &&
          playerState.rageActive &&
          Boolean(weapon) &&
          ability === "str" &&
          !ranged &&
          !useSkill;
        if (rageMeleeAttack) playerState.rageActivityThisTurn = true;
        const recklessAttack = selectedClassId === "barbaro" &&
          playerState.level >= 2 &&
          playerState.recklessAttackPending &&
          ability === "str" &&
          !ranged &&
          !useSkill;
        if (recklessAttack) {
          playerState.recklessAttackPending = false;
          playerState.recklessDefense = true;
        }
        const targetDistance = distanceBetween(playerPosition, target);
        const adjacentDisadvantage = ranged &&
          (hasHostileCreatureInMeleeRange() || targetDistance > weapon.range);
        const targetKey = `${target.x},${target.y}`;
        const spellAdvantage = target.spellMarked || playerState.trueStrikeTarget === target;
        const assassinFeatureActive = selectedClassId === "picaro" &&
          playerState.level >= 3 &&
          playerState.rogueArchetypeId === "assassin";
        const hasAssassinateAdvantage = assassinFeatureActive &&
          combatState &&
          combatState.order.some(entry =>
            entry.kind === "enemy" && entry.actor === target && !target.hasTakenTurn
          );
        const hasAdvantage = Boolean(
          spellAdvantage ||
          options.advantage ||
          hasAssassinateAdvantage ||
          recklessAttack ||
          playerState.wildMagicAdvantageTurns > 0
        );
        const rollWithAdvantage = hasAdvantage && !adjacentDisadvantage;
        const rollWithDisadvantage = adjacentDisadvantage && !hasAdvantage;
        const currentTurnKey = combatState ? `${combatState.round}:${combatState.turnIndex}` : "exploration";
        const rollLabelModifier = rollWithAdvantage
          ? " (ventaja)"
          : rollWithDisadvantage
            ? " (desventaja)"
            : "";
        const firstRoll = rollDie(20);
        const secondRoll = rollWithAdvantage || rollWithDisadvantage ? rollDie(20) : firstRoll;
        const natural = rollWithDisadvantage
          ? Math.min(firstRoll, secondRoll)
          : rollWithAdvantage ? Math.max(firstRoll, secondRoll) : firstRoll;
        const critical = natural === 20 || Boolean(assassinFeatureActive && target.surprised);
        const rollLabel = options.opportunity ? "Ataque de oportunidad" : useSkill ? profile.skill : weapon ? weapon.name : "Ataque sin arma";
        const rolls = rollWithAdvantage || rollWithDisadvantage ? [firstRoll, secondRoll] : [firstRoll];
        const total = showDiceRoll(
          `${rollLabel}${rollLabelModifier}`,
          20,
          natural,
          attackBonus,
          rolls,
          rollWithDisadvantage ? "menor" : "mayor"
        );
        if (playerState.trueStrikeTarget === target) playerState.trueStrikeTarget = null;
        if (target.spellMarked) target.spellMarked = false;
        const hit = critical || (natural !== 1 && total >= target.armorClass);
        let message = `${rollLabel}${rollLabelModifier}: ${total} contra CA ${target.armorClass}. `;

        if (hit) {
          let die = form ? form.die : useSkill ? 8 : weapon ? weapon.die : 4;
          let diceCount = form || useSkill ? 1 : weapon ? weapon.diceCount || 1 : 1;
          const otherHand = playerState.equipment.main === weaponId ? "off" : "main";
          if (!form && !useSkill && weapon && weapon.versatileDie && !playerState.equipment[otherHand]) {
            die = weapon.versatileDie;
          }
          if (!form && weapon && playerState.shillelaghTurns > 0 && ["staff", "club"].includes(weaponId)) {
            die = 8;
            diceCount = 1;
          }
          if (critical) diceCount *= 2;
          const brutalCriticalDice = critical &&
            selectedClassId === "barbaro" &&
            Boolean(weapon) &&
            !useSkill &&
            !ranged &&
            playerState.level >= 9
            ? playerState.level >= 17 ? 3 : playerState.level >= 13 ? 2 : 1
            : 0;
          diceCount += brutalCriticalDice;
          const damageModifier = options.offhand
            ? (rageMeleeAttack ? getBarbarianRageDamage(playerState.level) : 0)
            : abilityModifierValue +
              (useSkill ? Math.floor(profile.skillDamage / 4) : 0) +
              (rageMeleeAttack ? getBarbarianRageDamage(playerState.level) : 0);
          const rolledDamage = options.unarmed && !useSkill && !form
            ? { total: Math.max(0, 1 + damageModifier) }
            : rollDicePool(`${target.name}: daño`, diceCount, die, damageModifier);
          const damageRoll = {
            ...rolledDamage,
            total: playerState.wildMagicMaxDamageTurns > 0
              ? Math.max(0, diceCount * die + damageModifier)
              : Math.max(0, rolledDamage.total)
          };
          if (options.unarmed && !useSkill && !form) {
            document.getElementById("diceResult").textContent =
              `Golpe sin arma: 1 ${formatModifier(damageModifier)} = ${damageRoll.total}`;
          }
          target.hp = Math.max(0, target.hp - damageRoll.total);
          message += `Acertaste: ${target.name} recibe ${damageRoll.total} de daño${critical ? " crítico" : ""}.`;
          if (rageMeleeAttack) message += ` Ira: +${getBarbarianRageDamage(playerState.level)} de daño.`;
          if (brutalCriticalDice) message += ` Crítico brutal: +${brutalCriticalDice} dado${brutalCriticalDice > 1 ? "s" : ""} de arma.`;
          const canSneakAttack = selectedClassId === "picaro" &&
            playerState.sneakAttackTurn !== currentTurnKey &&
            !useSkill &&
            weapon &&
            ((weapon.properties || []).includes("finesse") || ranged) &&
            rollWithAdvantage;
          if (canSneakAttack) {
            const sneakDice = Math.ceil(playerState.level / 2) * (critical ? 2 : 1);
            const sneakDamage = rollDicePool("Ataque furtivo", sneakDice, 6).total;
            target.hp = Math.max(0, target.hp - sneakDamage);
            playerState.sneakAttackTurn = currentTurnKey;
            message += ` Ataque furtivo añade ${sneakDamage} de daño (${Math.ceil(playerState.level / 2)}d6${critical ? " crítico" : ""}).`;
          }
          if (!useSkill && !options.opportunity && playerState.markedEnemy === targetKey) {
            const markDice = rollDicePool(`${target.name}: Marca del cazador`, critical ? 2 : 1, 6);
            target.hp = Math.max(0, target.hp - markDice.total);
            message += ` La marca causa ${markDice.total} de daño adicional.`;
          }
          if (useSkill) {
            playerState.skillCooldown = 3;
            if (profile.heal) {
              const healed = Math.min(profile.heal, playerState.maxHp - playerState.hp);
              playerState.hp += healed;
              if (healed > 0) message += ` Recuperas ${healed} PV.`;
            }
          } else if (playerState.skillCooldown > 0) {
            playerState.skillCooldown--;
          }
        } else {
          message += `Fallaste: no alcanzaste a ${target.name}.`;
          if (useSkill) playerState.skillCooldown = 3;
          else if (playerState.skillCooldown > 0) playerState.skillCooldown--;
        }

        if (target.hp <= 0) {
          const result = defeatEnemy(target, Boolean(options.moveIntoCell && !options.opportunity));
          message += ` ${target.name} cae. Ganas ${target.xp} XP.`;
          if (result.gold) message += ` Recuperas ${result.gold} po.`;
          if (result.levels.length) message += ` ${formatLevelUpSummary(result.levels)}.`;
          return { message, defeated: true, victory: result.victory };
        }
        return { message, defeated: false, victory: false };
      }

      function triggerPlayerOpportunityAttack(enemy, destination) {
        const resources = getPlayerTurnResources();
        if (!combatState || !resources || !resources.reaction ||
            distanceBetween(playerPosition, enemy) > 1 ||
            distanceBetween(playerPosition, destination) <= 1) return false;
        resources.reaction = false;
        const meleeWeaponId = getEquippedMeleeWeaponId(playerState);
        const result = resolvePlayerWeaponAttack(enemy, false, {
          opportunity: true,
          weaponId: meleeWeaponId,
          unarmed: !meleeWeaponId
        });
        setMessage(result.message);
        if (result.victory) endAdventure(true, result.message);
        else updateHUD();
        return result.defeated;
      }

      function attackEnemy(useSkill) {
        if (!gameStarted || !activeEnemy || !isPlayerTurn()) return;
        const profile = CLASSES[selectedClassId];
        const form = playerState.form ? WILD_SHAPES[playerState.form] : null;
        if (useSkill && (playerState.skillCooldown > 0 || form)) return;
        const target = activeEnemy;
        const weapon = getEquippedWeapon(playerState);
        const range = useSkill ? 1 : weapon && weapon.range ? weapon.range : 1;
        const maximumRange = useSkill ? range : weapon && weapon.longRange ? weapon.longRange : range;
        if (distanceBetween(playerPosition, target) > maximumRange) {
          const rangeLabel = maximumRange === 1 ? "1 casilla (5 pies)" : `${maximumRange} casillas (${maximumRange * 5} pies)`;
          setMessage(`${useSkill ? profile.skill : "Tu arma"} tiene alcance de ${rangeLabel}. Acércate al enemigo.`);
          return;
        }
        if (!useSkill && weapon && weapon.ammunition &&
            playerState.ammunition[weapon.ammunition] <= 0) {
          setMessage(`No te quedan ${weapon.ammunition === "arrows" ? "flechas" : "virotes"}.`);
          return;
        }
        const hasStealthAdvantage = playerState.stealthed;
        const startsCombatAfterAttack = !combatState && hasStealthAdvantage;
        const surprisedEnemies = startsCombatAfterAttack
          ? [...enemies.values()].filter(enemy => !canEnemyDetectPlayer(enemy))
          : [];
        if (startsCombatAfterAttack) {
          playerState.stealthed = false;
          playerState.stealthCheckTotal = 0;
          target.surprised = surprisedEnemies.includes(target);
          const result = resolvePlayerWeaponAttack(target, useSkill, {
            moveIntoCell: !weapon || !(weapon.properties || []).includes("ranged"),
            advantage: hasStealthAdvantage
          });
          if (result.victory) {
            endAdventure(true, result.message);
            return;
          }
          setMessage(result.message);
          startCombatAfterStealthAttack(target, surprisedEnemies);
          return;
        }
        playerState.stealthed = false;
        playerState.stealthCheckTotal = 0;
        if (!ensureCombatStartedForAction(target, hasStealthAdvantage, surprisedEnemies)) return;
        activeEnemy = target;
        if (distanceBetween(playerPosition, target) > maximumRange) {
          setMessage(`${useSkill ? profile.skill : "Tu arma"} alcanza ${maximumRange} casillas. Acércate al enemigo.`);
          updateHUD();
          return;
        }
        if (!consumePlayerResource("action", "Preparas tu ataque.")) return;
        if (!useSkill && selectedClassId === "barbaro" && playerState.level >= 5) {
          playerState.attackActionUsed = true;
        }
        const result = resolvePlayerWeaponAttack(target, useSkill, {
          moveIntoCell: !weapon || !(weapon.properties || []).includes("ranged"),
          advantage: hasStealthAdvantage
        });
        if (result.victory) {
          endAdventure(true, result.message);
          return;
        }
        completePlayerAction(result.message);
      }

      function castSpell() {
        if (!gameStarted || !playerState || !isPlayerTurn() || !playerState.spells.length || playerState.form) return;
        const spellId = document.getElementById("spellSelect").value;
        const spell = SPELLS[spellId];
        if (!spell) return;
        const usesSlot = getSpellLevel(spell) > 0;
        const actionResource = spell.actionType === "bonus" ? "bonusAction" : "action";
        const needsTarget = spellRequiresTarget(spell);
        const selectedEnemy = needsTarget
          ? enemies.get(document.getElementById("spellTargetSelect").value)
          : activeEnemy;
        if (usesSlot && !playerState.preparedSpells.includes(spellId)) {
          setMessage(`${spell.name} no está preparado.`);
          return;
        }
        if (!usesSlot && selectedClassId === "bardo" && !playerState.knownCantrips.includes(spellId)) {
          setMessage(`${spell.name} no está entre los trucos que conoce el bardo.`);
          return;
        }
        const spellSlotIndex = usesSlot ? getAvailableSpellSlotIndex(playerState, spell) : -1;
        if (usesSlot && spellSlotIndex < 0) {
          setMessage(`No tienes una ranura disponible para ${spell.name}.`);
          updateHUD();
          return;
        }
        if (!canUsePlayerResource(actionResource)) {
          setMessage(actionResource === "bonusAction" ? "Ya usaste tu acción adicional este turno." : "Ya usaste tu acción este turno.");
          updateHUD();
          return;
        }
        if (needsTarget && !selectedEnemy) {
          setMessage("Elige una criatura válida como objetivo del conjuro.");
          return;
        }
        if (spell.effect === "animalOnly" && selectedEnemy && selectedEnemy.type !== "beast") {
          setMessage(`${spell.name} solo puede afectar a una bestia; no se consume acción ni ranura.`);
          return;
        }
        if (spell.effect === "contextual") {
          setMessage(`${spell.name} no tiene un objetivo apropiado en esta escena; no se consume acción ni ranura.`);
          return;
        }
        if (spell.effect === "mageHand" &&
            (treasureRoomId === null || treasureClaimed || !isInRoom(treasureRoomId) || combatState)) {
          setMessage("No hay un cofre desatendido al alcance de Mano de mago; no se consume acción ni ranura.");
          return;
        }
        if (spell.effect === "detectMagic" && !getNearbyUndiscoveredTraps(12).length) {
          setMessage("Detectar magia no encuentra un efecto mágico cercano; no se consume acción ni ranura.");
          return;
        }
        if (spell.effect === "shillelagh" &&
            !["staff", "club"].includes(getEquippedWeaponId(playerState))) {
          setMessage("Shillelagh requiere tener un garrote o bastón en la mano.");
          updateHUD();
          return;
        }
        if (needsTarget) {
          const distance = Math.max(Math.abs(selectedEnemy.x - playerPosition.x), Math.abs(selectedEnemy.y - playerPosition.y));
          if (distance > spell.range) {
            setMessage(`${spell.name} tiene un alcance de ${spell.range} casillas (${spell.range * 5} pies).`);
            return;
          }
        }

        const stat = getSpellStat(spell, selectedClassId);
        const statBonus = abilityModifier(playerState.attributes[stat]);
        const attackBonus = PROFICIENCY_BONUS_BY_LEVEL(playerState.level) + statBonus;
        const saveDc = 8 + PROFICIENCY_BONUS_BY_LEVEL(playerState.level) + statBonus;
        const attackingFromStealth = playerState.stealthed && needsTarget;
        const startsCombatAfterCast = attackingFromStealth && !combatState;
        const hasStealthAdvantage = attackingFromStealth &&
          !spell.autoHit &&
          spell.attackType !== "save" &&
          !(spell.radius > 0) &&
          !spell.effect;
        const surprisedEnemies = startsCombatAfterCast
          ? [...enemies.values()].filter(enemy => !canEnemyDetectPlayer(enemy))
          : [];
        if (needsTarget && !startsCombatAfterCast &&
            !ensureCombatStartedForAction(selectedEnemy, attackingFromStealth, surprisedEnemies)) return;
        playerState.stealthed = false;
        if (needsTarget) {
          activeEnemy = selectedEnemy;
          const currentDistance = Math.max(Math.abs(activeEnemy.x - playerPosition.x), Math.abs(activeEnemy.y - playerPosition.y));
          if (currentDistance > spell.range) {
            setMessage(`${spell.name} tiene un alcance de ${spell.range} casillas (${spell.range * 5} pies).`);
            updateHUD();
            return;
          }
        }
        const targets = needsTarget ? getSpellTargets(spell, selectedEnemy) : [];
        if (needsTarget && !targets.length) {
          setMessage(`${spell.name} no alcanza a ningún enemigo.`);
          updateHUD();
          return;
        }
        const actionName = actionResource === "bonusAction" ? "acción adicional" : "acción";
        if (!consumePlayerResource(actionResource, `Lanzas ${spell.name} como ${actionName}.`)) return;
        if (usesSlot) consumeSpellSlot(playerState, spellSlotIndex);
        const slotNote = usesSlot ? ` Ranura utilizada: nivel ${spellSlotIndex + 1}.` : "";
        const finishCast = message => {
          const resultMessage = `${message}${slotNote}`;
          if (startsCombatAfterCast) {
            setMessage(resultMessage);
            startCombatAfterStealthAttack(selectedEnemy, surprisedEnemies);
          } else {
            completePlayerAction(resultMessage);
          }
        };
        const upcastDice = usesSlot && spell.upcast
          ? Math.max(0, spellSlotIndex + 1 - getSpellLevel(spell))
          : 0;

        if (spell.effect === "shillelagh") {
          playerState.shillelaghTurns = spell.duration || 10;
          finishCast(`Shillelagh imbuye tu arma durante ${playerState.shillelaghTurns} turnos.`);
          return;
        }

        if (spell.effect === "light") {
          playerState.magicalLight = true;
          updateVisibility();
          finishCast(`${spell.name} ilumina las salas oscuras cercanas.`);
          return;
        }
        if (spell.effect === "mageHand") {
          treasureClaimed = true;
          const gold = 4 + rollDie(6);
          playerState.gold += gold;
          const potionFound = rollDie(2) === 1;
          if (potionFound) playerState.potions++;
          finishCast(`Mano de mago abre el cofre a distancia: encuentras ${gold} po${potionFound ? " y una poción de curación" : ""}.`);
          return;
        }
        if (spell.effect === "detectMagic") {
          const traps = getNearbyUndiscoveredTraps(12);
          for (const trap of traps) knownTraps.add(trap.key);
          updateVisibility();
          finishCast(traps.length
            ? `${spell.name} revela ${traps.length} trampa${traps.length === 1 ? "" : "s"} cercana${traps.length === 1 ? "" : "s"}.`
            : `${spell.name} no detecta magia en las cercanías.`);
          return;
        }
        if (spell.effect === "disguise") {
          playerState.stealthed = true;
          finishCast(`${spell.name} te oculta a la vista.`);
          return;
        }
        if (spell.effect === "featherFall") {
          playerState.trapProtection = true;
          finishCast(`${spell.name} te protege de la siguiente trampa.`);
          return;
        }
        if (spell.effect === "heroism") {
          const temporaryHp = Math.max(1, 5 + statBonus);
          playerState.temporarySpellHp = Math.max(playerState.temporarySpellHp, temporaryHp);
          finishCast(`${spell.name} te concede ${playerState.temporarySpellHp} PV temporales.`);
          return;
        }
        if (spell.effect === "longstrider") {
          playerState.movementBonus = 2;
          finishCast(`${spell.name} aumenta tu movimiento en 10 pies.`);
          return;
        }
        if (spell.effect === "identify") {
          finishCast(`${spell.name}: ${activeEnemy.name} tiene ${activeEnemy.hp}/${activeEnemy.maxHp} PV y CA ${activeEnemy.armorClass}.`);
          return;
        }
        if (spell.effect === "trueStrike") {
          playerState.trueStrikeTarget = selectedEnemy;
          finishCast(`${spell.name}: tendrás ventaja en tu próximo ataque contra ${selectedEnemy.name}.`);
          return;
        }
        if (spell.effect === "mark") {
          playerState.markedEnemy = `${activeEnemy.x},${activeEnemy.y}`;
          const message = `${spell.name}: ${activeEnemy.name} queda marcado. Tus ataques con arma le causarán 1d6 adicional.`;
          finishCast(message);
          return;
        }
        if (["control", "distraction", "attackPenalty"].includes(spell.effect)) {
          const save = rollEnemySavingThrow(selectedEnemy, spell.saveAbility || "wis");
          const resisted = save >= saveDc;
          if (!resisted) {
            if (spell.effect === "attackPenalty") selectedEnemy.spellAttackDisadvantage = true;
            else selectedEnemy.spellSkipTurn = true;
          }
          const result = resisted
            ? `${selectedEnemy.name} resiste ${spell.name} (salvación contra CD ${saveDc}).`
            : `${selectedEnemy.name} falla su salvación contra CD ${saveDc}; ${spell.effect === "attackPenalty" ? "tendrá desventaja en su próximo ataque" : "perderá su próximo turno"}.`;
          finishCast(`${spell.name}: ${result}`);
          return;
        }
        if (spell.effect === "faerieFire") {
          const save = rollEnemySavingThrow(selectedEnemy, "dex");
          if (save >= saveDc) {
            finishCast(`${selectedEnemy.name} evita ${spell.name} (salvación contra CD ${saveDc}).`);
          } else {
            selectedEnemy.spellMarked = true;
            finishCast(`${spell.name} resalta a ${selectedEnemy.name}; tendrás ventaja en tu próximo ataque contra él.`);
          }
          return;
        }

        if (spell.effect === "heal") {
          const healingDiceCount = 1 + upcastDice;
          const healingRoll = rollDicePool(spell.name, healingDiceCount, spell.die, statBonus);
          const restored = Math.min(playerState.maxHp - playerState.hp, Math.max(0, healingRoll.total));
          playerState.hp += restored;
          const message = `${spell.name} restaura ${restored} PV${statBonus ? ` (${healingDiceCount}d${spell.die} ${formatModifier(statBonus)} por característica)` : ""}.`;
          finishCast(message);
          return;
        }

        let message = `${spell.name}: `;
        for (const target of targets) {
          if (!enemies.has(`${target.x},${target.y}`)) continue;
          const usesSave = spell.attackType === "save" || spell.radius > 0;
          let critical = false;
          if (!usesSave && !spell.autoHit) {
            const adjacentDisadvantage = spell.range > 1 && hasHostileCreatureInMeleeRange();
            const rollWithAdvantage = hasStealthAdvantage && !adjacentDisadvantage;
            const rollWithDisadvantage = adjacentDisadvantage && !hasStealthAdvantage;
            const firstRoll = rollDie(20);
            const secondRoll = rollWithAdvantage || rollWithDisadvantage ? rollDie(20) : firstRoll;
            const natural = rollWithDisadvantage
              ? Math.min(firstRoll, secondRoll)
              : rollWithAdvantage
              ? Math.max(firstRoll, secondRoll)
              : firstRoll;
            const rollModifier = rollWithAdvantage
              ? " (ventaja)"
              : rollWithDisadvantage ? " (desventaja)" : "";
            const rolls = rollWithAdvantage || rollWithDisadvantage
              ? [firstRoll, secondRoll]
              : [firstRoll];
            const total = showDiceRoll(
              `Ataque de conjuro${rollModifier}`,
              20,
              natural,
              attackBonus,
              rolls,
              rollWithDisadvantage ? "menor" : "mayor"
            );
            critical = natural === 20;
            if (natural !== 20 && (natural === 1 || total < target.armorClass)) {
              message += `Fallaste: ${target.name} esquiva (${total} contra CA ${target.armorClass}).`;
              continue;
            }
          }
          const damageModifier = spell.addAbilityModifier === true || !spell.source ? Math.max(0, statBonus) : 0;
          const damageDiceCount = (getSpellDamageDiceCount(spell, playerState.level) + upcastDice) * (critical ? 2 : 1);
          const damageRoll = rollDicePool(
            `${target.name}: daño`,
            damageDiceCount,
            spell.die,
            damageModifier + (spell.flatDamage || 0)
          );
          let damage = damageRoll.total;
          if (usesSave) {
            const saveAbility = spell.saveAbility || "dex";
            const save = rollEnemySavingThrow(target, saveAbility);
            if (save >= saveDc) {
              damage = spell.halfOnSave || spell.radius > 0 ? Math.floor(damage / 2) : 0;
            } else if (spell.attackPenalty) {
              target.spellAttackDisadvantage = true;
            }
            message += `${target.name} ${save >= saveDc ? (damage ? "resiste parcialmente" : "resiste") : "recibe"} ${damage} de daño${save >= saveDc ? ` (salvación contra CD ${saveDc})` : ""}. `;
          } else {
            message += `${target.name} recibe ${damage} de daño${spell.damageLabel ? ` de ${spell.damageLabel}` : ""}. `;
          }
          target.hp = Math.max(0, target.hp - damage);
          if (target.hp <= 0) {
            const result = defeatEnemy(target, target === activeEnemy);
            message += `${target.name} cae; +${target.xp} XP. `;
            if (result.gold) message += `Recuperas ${result.gold} po. `;
            if (result.levels.length) message += `${formatLevelUpSummary(result.levels)}. `;
            if (result.victory) {
              endAdventure(true, `${message}${slotNote}`);
              return;
            }
          }
        }
        finishCast(message);
      }

      function useRacialAbility() {
        if (!gameStarted || !isPlayerTurn() || !activeEnemy || !playerState || playerState.breathUses <= 0 || playerState.form) return;
        if (!canUsePlayerResource("action")) {
          setMessage("Ya usaste tu acción este turno.");
          updateHUD();
          return;
        }
        const ancestry = DRACONIC_ANCESTRIES[playerState.draconicAncestryId];
        if (!ancestry) {
          setMessage("No se encontró la ascendencia dracónica del personaje.");
          return;
        }
        const target = activeEnemy;
        playerState.stealthed = false;
        if (!ensureCombatStartedForAction(target)) return;
        activeEnemy = target;
        const range = ancestry.breathShape === "line" ? 6 : 3;
        const distance = Math.max(Math.abs(activeEnemy.x - playerPosition.x), Math.abs(activeEnemy.y - playerPosition.y));
        if (distance > range) {
          setMessage(`El aliento alcanza ${range} casillas (${range * 5} pies).`);
          return;
        }
        const targets = getSpellTargets({
          shape: ancestry.breathShape,
          radius: 0,
          range
        });
        if (!targets.length) {
          setMessage("El aliento no alcanza a ningún enemigo.");
          return;
        }
        if (!consumePlayerResource("action", "Preparas tu aliento dracónico.")) return;
        playerState.breathUses--;
        const diceCount = getBreathDice(playerState.level);
        const saveDc = 8 + PROFICIENCY_BONUS_BY_LEVEL(playerState.level) + abilityModifier(playerState.attributes.con);
        let message = `Aliento de ${ancestry.damageLabel} (${ancestry.shapeLabel}, ${diceCount}d6; CD ${saveDc} de DES): `;
        for (const target of targets) {
          const roll = rollDicePool("Aliento", diceCount, 6);
          const save = rollEnemySavingThrow(target, "dex");
          const damage = save >= saveDc ? Math.floor(roll.total / 2) : roll.total;
          target.hp = Math.max(0, target.hp - damage);
          message += `${target.name}: ${damage} de ${ancestry.damageLabel}${save >= saveDc ? " (mitad por salvación)" : ""}. `;
          if (target.hp <= 0) {
            const result = defeatEnemy(target, target === activeEnemy);
            message += `+${target.xp} XP. `;
            if (result.gold) message += `Recuperas ${result.gold} po. `;
            if (result.levels.length) message += `${formatLevelUpSummary(result.levels)}. `;
            if (result.victory) {
              endAdventure(true, message);
              return;
            }
          }
        }
        completePlayerAction(message);
      }

      function transformDruid() {
        if (!gameStarted || !isPlayerTurn() || selectedClassId !== "druida" || combatState || !playerState || playerState.level < 2) return;
        if (playerState.form) {
          const previous = WILD_SHAPES[playerState.form];
          playerState.form = null;
          playerState.formHp = 0;
          setMessage(`${previous.name} vuelve a su forma normal.`);
        } else {
          if (playerState.wildShapeUses <= 0) return;
          playerState.form = document.getElementById("wildShapeSelect").value;
          playerState.formHp = WILD_SHAPES[playerState.form].hp;
          playerState.wildShapeUses--;
          setMessage(`Te transformas en ${WILD_SHAPES[playerState.form].name}. Su reserva de vida absorbe el daño primero.`);
        }
        renderPlayer();
        updateHUD();
      }

      function restAtFire() {
        if (!gameStarted || fireUsed || combatState) return;
        const tile = dungeonEl.children[playerPosition.y * W + playerPosition.x];
        if (!tile || tile.dataset.type !== "campfire") return;
        const recovered = Math.min(12, playerState.maxHp - playerState.hp);
        playerState.hp += recovered;
        fireUsed = true;
        playerState.spellCharges = playerState.spellSlots;
        playerState.spellChargesByLevel = [...playerState.spellSlotsByLevel];
        playerState.markedEnemy = null;
        playerState.trueStrikeTarget = null;
        playerState.temporarySpellHp = 0;
        playerState.movementBonus = 0;
        playerState.trapProtection = false;
        playerState.wildShapeUses = 2;
        if (selectedClassId === "barbaro") {
          playerState.rageUses = getBarbarianRageLimit(playerState.level);
          playerState.rageActive = false;
          playerState.rageTurnsRemaining = 0;
          playerState.rageActivityThisTurn = false;
        }
        playerState.breathUses = playerState.raceId === "draconido" ? 1 : 0;
        playerState.form = null;
        playerState.formHp = 0;
        tile.classList.add("used-fire");
        setMessage(recovered ? `Descansas, recuperas ${recovered} de vida y recargas tus habilidades.` : "Descansas junto a la fogata y recargas tus habilidades.");
        updateHUD();
      }

      function showToast(message) {
        const toast = document.getElementById("toast");
        toast.textContent = message;
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
      }

      function showToastAfterDice(message) {
        if (activeDicePresentation || dicePresentationQueue.length) {
          pendingToastMessage = message;
          return;
        }
        showToast(message);
      }

      function resetEncounterRewards() {
        encounterRewards = { xp: 0, gold: 0, levels: [] };
      }

      function queueCombatVictoryAnnouncement(title = "¡Combate ganado!", summary = "Has derrotado a todos los enemigos del encuentro.") {
        const announcement = {
          title,
          summary,
          rewards: {
            xp: encounterRewards.xp,
            gold: encounterRewards.gold,
            levels: [...encounterRewards.levels]
          }
        };
        if (activeDicePresentation || dicePresentationQueue.length) {
          pendingVictoryAnnouncement = announcement;
          return;
        }
        showCombatVictoryAnnouncement(announcement);
      }

      function showCombatVictoryAnnouncement(announcement) {
        combatVictoryTitle.textContent = announcement.title;
        combatVictorySummary.textContent = announcement.summary;
        combatVictoryRewards.replaceChildren();
        const rewards = [];
        if (announcement.rewards.xp) {
          rewards.push({ label: "Experiencia", value: `+${announcement.rewards.xp} XP` });
        }
        if (announcement.rewards.gold) {
          rewards.push({ label: "Oro", value: `+${announcement.rewards.gold} po` });
        }
        if (announcement.rewards.levels.length) {
          rewards.push({
            label: "¡Subida de nivel!",
            value: formatLevelUpSummary(announcement.rewards.levels),
            levelUp: true
          });
        }
        if (!rewards.length) rewards.push({ label: "Recompensas", value: "Sin recompensas adicionales" });
        for (const reward of rewards) {
          const row = document.createElement("div");
          row.className = `combat-victory-reward${reward.levelUp ? " level-up" : ""}`;
          const label = document.createElement("span");
          label.className = "combat-victory-reward-label";
          label.textContent = reward.label;
          const value = document.createElement("span");
          value.className = "combat-victory-reward-value";
          value.textContent = reward.value;
          row.append(label, value);
          combatVictoryRewards.append(row);
        }
        combatVictoryDialog.showModal();
      }

      combatVictoryClose.addEventListener("click", () => combatVictoryDialog.close());

      function moveInitiativeTracker(left, top) {
        const maxLeft = Math.max(0, window.innerWidth - initiativeTracker.offsetWidth);
        const maxTop = Math.max(0, window.innerHeight - initiativeTracker.offsetHeight);
        initiativeTracker.style.left = `${Math.max(0, Math.min(left, maxLeft))}px`;
        initiativeTracker.style.top = `${Math.max(0, Math.min(top, maxTop))}px`;
        initiativeTracker.style.right = "auto";
      }

      initiativeTrackerHeader.addEventListener("pointerdown", event => {
        if (event.button !== 0 || event.target.closest("button") || initiativeTracker.hidden) return;
        const bounds = initiativeTracker.getBoundingClientRect();
        initiativeTracker.style.left = `${bounds.left}px`;
        initiativeTracker.style.top = `${bounds.top}px`;
        initiativeTracker.style.right = "auto";
        initiativeTrackerDrag = {
          pointerId: event.pointerId,
          offsetX: event.clientX - bounds.left,
          offsetY: event.clientY - bounds.top
        };
        initiativeTrackerHeader.classList.add("dragging");
        initiativeTrackerHeader.setPointerCapture(event.pointerId);
        event.preventDefault();
      });
      initiativeTrackerHeader.addEventListener("pointermove", event => {
        if (!initiativeTrackerDrag || event.pointerId !== initiativeTrackerDrag.pointerId) return;
        moveInitiativeTracker(
          event.clientX - initiativeTrackerDrag.offsetX,
          event.clientY - initiativeTrackerDrag.offsetY
        );
      });
      const finishInitiativeTrackerDrag = event => {
        if (!initiativeTrackerDrag || event.pointerId !== initiativeTrackerDrag.pointerId) return;
        initiativeTrackerDrag = null;
        initiativeTrackerHeader.classList.remove("dragging");
      };
      initiativeTrackerHeader.addEventListener("pointerup", finishInitiativeTrackerDrag);
      initiativeTrackerHeader.addEventListener("pointercancel", finishInitiativeTrackerDrag);
      initiativeTrackerHeader.addEventListener("keydown", event => {
        if (event.target.closest("button")) return;
        const movement = {
          ArrowUp: [0, -16],
          ArrowDown: [0, 16],
          ArrowLeft: [-16, 0],
          ArrowRight: [16, 0]
        }[event.key];
        if (!movement) return;
        const bounds = initiativeTracker.getBoundingClientRect();
        moveInitiativeTracker(bounds.left + movement[0], bounds.top + movement[1]);
        event.preventDefault();
      });
      window.addEventListener("resize", () => {
        if (!initiativeTracker.style.left) return;
        const bounds = initiativeTracker.getBoundingClientRect();
        moveInitiativeTracker(bounds.left, bounds.top);
      });

      function randomSeed() {
        return Math.random().toString(36).slice(2, 8).toUpperCase();
      }

      document.getElementById("startGameButton").addEventListener("click", startAdventure);
      document.getElementById("characterName").addEventListener("input", updateCharacterCreationValidation);
      document.getElementById("changeClassButton").addEventListener("click", () => {
        gameStarted = false;
        gameOver = false;
        activeEnemy = null;
        combatState = null;
        playerState = null;
        document.getElementById("characterName").value = "";
        document.getElementById("creationValidation").hidden = true;
        document.getElementById("creationValidation").textContent = "";
        resetCharacterRaceSelection();
        resetCharacterClassSelection();
        setGameScreen(false);
        document.getElementById("startGameButton").textContent = "Comenzar aventura →";
        setMessage("Escribe un nombre y elige una raza y una clase para comenzar una nueva aventura.");
        updateHUD();
      });

      document.getElementById("attackButton").addEventListener("click", () => attackEnemy(false));
      document.getElementById("recklessAttackButton").addEventListener("click", prepareRecklessAttack);
      document.getElementById("skillButton").addEventListener("click", () => attackEnemy(true));
      document.getElementById("barbarianRageButton").addEventListener("click", useBarbarianRage);
      document.getElementById("endTurnButton").addEventListener("click", () => finishPlayerTurn("Terminas tu turno."));
      initiativeTrackerToggle.addEventListener("click", () => {
        setInitiativeTrackerMinimized(!initiativeTrackerBody.hidden);
      });
      document.getElementById("bonusActionButton").addEventListener("click", useCunningAction);
      document.getElementById("castSpellButton").addEventListener("click", castSpell);
      document.getElementById("racialAbilityButton").addEventListener("click", useRacialAbility);
      document.getElementById("restButton").addEventListener("click", restAtFire);
      document.getElementById("openTreasureButton").addEventListener("click", openTreasureChest);
      document.getElementById("merchantTalkButton").addEventListener("click", () => {
        if (!gameStarted || !playerState || !isInRoom(merchantRoomId) || combatState) return;
        merchantDialogue = MERCHANT_DIALOGUES[Math.floor(Math.random() * MERCHANT_DIALOGUES.length)];
        renderMerchant();
      });
      document.getElementById("merchantStock").addEventListener("click", event => {
        const button = event.target.closest(".merchant-buy");
        if (button && !button.disabled) buyMerchantItem(button.dataset.itemId);
      });
      document.getElementById("stealthButton").addEventListener("click", enterStealth);
      document.getElementById("pickpocketButton").addEventListener("click", pickpocketGoblin);
      document.getElementById("investigateButton").addEventListener("click", investigateTrap);
      document.getElementById("usePotionButton").addEventListener("click", usePotion);
      document.getElementById("unequipArmorButton").addEventListener("click", unequipBarbarianArmor);
      document.getElementById("transformButton").addEventListener("click", transformDruid);
      document.getElementById("spellSelect").addEventListener("change", () => {
        updateSpellDescription();
        updateSpellPreview();
        updateHUD();
      });
      document.getElementById("spellTargetSelect").addEventListener("change", event => {
        activeEnemy = enemies.get(event.target.value) || null;
        updateSpellPreview();
        updateHUD();
      });
      document.getElementById("draconicAncestrySelect").addEventListener("change", () => {
        updateDraconicAncestryDescription();
        updateHUD();
      });
      document.getElementById("wildShapeSelect").addEventListener("change", updateWildShape);
      document.getElementById("rollAttributesButton").addEventListener("click", rollAttributes);
      document.getElementById("hitPointMethodSelect").addEventListener("change", () => {
        updateClassPreview();
        updateHUD();
      });
      document.getElementById("dwarfToolSelect").addEventListener("change", updateHUD);
      document.getElementById("inventoryList").addEventListener("click", event => {
        const button = event.target.closest(".inventory-action");
        if (!button || button.disabled) return;
        if (button.dataset.action === "equip") {
          changeEquipment(button.dataset.slot, button.dataset.itemId);
        } else if (button.dataset.action === "unequip") {
          changeEquipment(button.dataset.slot, "");
        } else if (button.dataset.action === "equip-armor") {
          equipArmor(button.dataset.itemId);
        }
      });
      document.getElementById("weaponAbilitySelect").addEventListener("change", event => {
        if (!playerState) return;
        playerState.weaponAbility = event.target.value;
        updateHUD();
      });
      for (const button of document.querySelectorAll(".die-button")) {
        button.addEventListener("click", () => {
          const sides = Number(button.dataset.die);
          showDiceRoll("Tirada libre", sides, rollDie(sides));
        });
      }
      for (const button of document.querySelectorAll(".move-control")) {
        button.addEventListener("click", () => movePlayer(Number(button.dataset.dx), Number(button.dataset.dy)));
      }
      dungeonEl.addEventListener("click", event => {
        const tile = event.target.closest(".tile");
        if (!tile || tile.classList.contains("unseen")) return;
        const enemy = enemies.get(`${tile.dataset.x},${tile.dataset.y}`);
        if (!enemy || !gameStarted || !canPlayerDetectEnemy(enemy)) return;
        activeEnemy = enemy;
        setMessage(`${enemy.name} seleccionado.`);
        updateHUD();
      });

      document.addEventListener("keydown", event => {
        if (event.target instanceof HTMLElement && event.target.isContentEditable) return;
        if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) return;
        if (event.key === " " || event.key === "Spacebar") {
          event.preventDefault();
          attackEnemy(false);
          return;
        }
        if (event.key === "q" || event.key === "Q") {
          event.preventDefault();
          attackEnemy(true);
          return;
        }
        if (event.key === "h" || event.key === "H") {
          event.preventDefault();
          restAtFire();
          return;
        }
        if (event.key === "v" || event.key === "V") {
          event.preventDefault();
          castSpell();
          return;
        }
        if (event.key === "b" || event.key === "B") {
          event.preventDefault();
          useRacialAbility();
          return;
        }
        if (event.key === "t" || event.key === "T") {
          event.preventDefault();
          transformDruid();
          return;
        }
        if (event.key === "n" || event.key === "N") {
          event.preventDefault();
          enterStealth();
          return;
        }
        if (event.key === "j" || event.key === "J") {
          event.preventDefault();
          pickpocketGoblin();
          return;
        }
        if (event.key === "e" || event.key === "E") {
          event.preventDefault();
          investigateTrap();
          return;
        }
        if (event.key === "p" || event.key === "P") {
          event.preventDefault();
          usePotion();
          return;
        }
        if (event.key === "c" || event.key === "C") {
          event.preventDefault();
          useCunningAction();
          return;
        }
        if (event.key === "End") {
          event.preventDefault();
          finishPlayerTurn("Terminas tu turno.");
          return;
        }
        const moves = {
          ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
          ArrowDown: [0, 1], s: [0, 1], S: [0, 1],
          ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
          ArrowRight: [1, 0], d: [1, 0], D: [1, 0]
        };
        const move = moves[event.key];
        if (!move) return;
        event.preventDefault();
        movePlayer(move[0], move[1]);
      });

      const initialSeed = randomSeed();
      renderRulesReference();
      rollAttributes();
      renderRacePicker();
      renderClassPicker();
      generate(initialSeed);
      setMessage("Escribe un nombre y elige una raza y una clase para comenzar tu aventura.");
    })();
