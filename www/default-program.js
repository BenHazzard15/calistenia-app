// Rutina de inicio incluida en la app (instalaciones nuevas). Generada con tools/build_program.py
window.DEFAULT_PROGRAM = {
 "name": "Rutina de inicio · sin implementos",
 "minutes": 40,
 "note": "Hidrátate y come algo con proteína en las próximas horas.",
 "phases": [
  {
   "code": "F1",
   "name": "Fase 1 · Adaptación",
   "days": 14,
   "gap": 0,
   "elbow": false,
   "zone": "",
   "rir": "2–3",
   "desc": "Aprende la técnica de los movimientos básicos con poco volumen. Entrena 3 días por semana, en días no seguidos.",
   "criteria": "Completar al menos 5 sesiones con buena técnica y llegar al tope de repeticiones en la mayoría de los ejercicios.",
   "sessions": [
    {
     "code": "F1-A",
     "name": "Cuerpo completo A",
     "weekdays": [
      1,
      5
     ],
     "upper": true,
     "focus": "Sentadilla, flexiones inclinadas, puente y core",
     "blocks": [
      {
       "label": "Superserie 1",
       "type": "ss",
       "rounds": 3,
       "items": [
        {
         "id": "sentadilla-al-aire",
         "name": "Sentadilla al aire",
         "type": "reps",
         "sets": 3,
         "range": [
          10,
          15
         ],
         "perLeg": false,
         "rest": 60,
         "load": false,
         "img": "air_squat",
         "muscles": "Cuádriceps, glúteos",
         "tips": "Pies al ancho de hombros, baja como sentándote en una silla, con el pecho arriba y los talones apoyados. Sube empujando el suelo.",
         "easier": "Sentadilla a una silla: tócala y vuelve a subir.",
         "harder": "Bajada de 3 s o pausa de 2 s abajo.",
         "safety": ""
        },
        {
         "id": "flexiones-inclinadas",
         "name": "Flexiones inclinadas",
         "type": "reps",
         "sets": 3,
         "range": [
          8,
          12
         ],
         "perLeg": false,
         "rest": 60,
         "load": false,
         "img": "incline_pushup",
         "muscles": "Pecho, tríceps, hombro",
         "tips": "Manos en una mesa firme o en el respaldo de un sillón, cuerpo recto como tabla. Baja el pecho hasta el borde y sube.",
         "easier": "Superficie más alta, o manos en la pared.",
         "harder": "Superficie más baja.",
         "safety": ""
        }
       ]
      },
      {
       "label": "Superserie 2",
       "type": "ss",
       "rounds": 3,
       "items": [
        {
         "id": "puente-de-gluteo",
         "name": "Puente de glúteo",
         "type": "reps",
         "sets": 3,
         "range": [
          12,
          15
         ],
         "perLeg": false,
         "rest": 45,
         "load": false,
         "img": "glute_bridge",
         "muscles": "Glúteos, isquiotibiales",
         "tips": "Boca arriba, rodillas dobladas. Sube la cadera apretando los glúteos, pausa de 2 s arriba y baja lento.",
         "easier": "Menos rango.",
         "harder": "A una pierna.",
         "safety": ""
        },
        {
         "id": "superman",
         "name": "Superman",
         "type": "reps",
         "sets": 3,
         "range": [
          10,
          12
         ],
         "perLeg": false,
         "rest": 45,
         "load": false,
         "img": "superman",
         "muscles": "Espalda baja, glúteos, espalda alta",
         "tips": "Boca abajo, despega del suelo brazos y piernas a la vez, mirando al suelo. Pausa de 2 s arriba.",
         "easier": "Solo brazos o solo piernas.",
         "harder": "Pausa de 4 s arriba.",
         "safety": ""
        }
       ]
      },
      {
       "label": "Core",
       "type": "single",
       "rounds": 2,
       "items": [
        {
         "id": "plancha-en-antebrazos",
         "name": "Plancha en antebrazos",
         "type": "time",
         "sets": 2,
         "range": [
          20,
          30
         ],
         "perLeg": false,
         "rest": 45,
         "load": false,
         "img": "plank",
         "muscles": "Abdomen, core",
         "tips": "Codos bajo los hombros, cuerpo recto de cabeza a talones. Aprieta glúteos y abdomen; no dejes caer la cadera.",
         "easier": "Con las rodillas apoyadas.",
         "harder": "Levanta un pie a la vez.",
         "safety": ""
        }
       ]
      }
     ]
    },
    {
     "code": "F1-B",
     "name": "Cuerpo completo B",
     "weekdays": [
      3
     ],
     "upper": true,
     "focus": "Zancadas, flexiones inclinadas, isométrico y core",
     "blocks": [
      {
       "label": "Superserie 1",
       "type": "ss",
       "rounds": 3,
       "items": [
        {
         "id": "zancadas-sin-peso",
         "name": "Zancadas sin peso",
         "type": "reps",
         "sets": 3,
         "range": [
          8,
          10
         ],
         "perLeg": true,
         "rest": 60,
         "load": false,
         "img": "walking_lunge",
         "muscles": "Cuádriceps, glúteos",
         "tips": "Paso largo, baja hasta que ambas rodillas queden a 90° y la de atrás casi toque el suelo. Torso derecho.",
         "easier": "Zancada atrás apoyándote en una pared.",
         "harder": "Bajada de 3 s o con una mochila puesta.",
         "safety": ""
        },
        {
         "id": "flexiones-inclinadas",
         "name": "Flexiones inclinadas",
         "type": "reps",
         "sets": 3,
         "range": [
          8,
          12
         ],
         "perLeg": false,
         "rest": 60,
         "load": false,
         "img": "incline_pushup",
         "muscles": "Pecho, tríceps, hombro",
         "tips": "Manos en una mesa firme o en el respaldo de un sillón, cuerpo recto como tabla. Baja el pecho hasta el borde y sube.",
         "easier": "Superficie más alta, o manos en la pared.",
         "harder": "Superficie más baja.",
         "safety": ""
        }
       ]
      },
      {
       "label": "Superserie 2",
       "type": "ss",
       "rounds": 3,
       "items": [
        {
         "id": "sentadilla-isometrica-en-pared",
         "name": "Sentadilla isométrica en pared",
         "type": "time",
         "sets": 3,
         "range": [
          20,
          40
         ],
         "perLeg": false,
         "rest": 45,
         "load": false,
         "img": null,
         "muscles": "Cuádriceps",
         "tips": "Espalda pegada a la pared y rodillas a 90°.",
         "easier": "Rodillas menos dobladas.",
         "harder": "Más tiempo.",
         "safety": ""
        },
        {
         "id": "dead-bug",
         "name": "Dead bug",
         "type": "reps",
         "sets": 3,
         "range": [
          8,
          10
         ],
         "perLeg": true,
         "rest": 45,
         "load": false,
         "img": "deadbug",
         "muscles": "Core profundo",
         "tips": "Boca arriba, zona lumbar pegada al suelo. Estira brazo y pierna contrarios exhalando. Reps por lado.",
         "easier": "Mueve solo las piernas.",
         "harder": "Pausa de 3 s estirado.",
         "safety": ""
        }
       ]
      },
      {
       "label": "Core",
       "type": "single",
       "rounds": 2,
       "items": [
        {
         "id": "plancha-lateral",
         "name": "Plancha lateral",
         "type": "time",
         "sets": 2,
         "range": [
          15,
          25
         ],
         "perLeg": true,
         "rest": 45,
         "load": false,
         "img": "side_plank",
         "muscles": "Oblicuos, glúteo medio",
         "tips": "Codo bajo el hombro y cuerpo recto. Segundos por lado.",
         "easier": "Con la rodilla de abajo apoyada.",
         "harder": "Levanta la pierna de arriba.",
         "safety": ""
        }
       ]
      }
     ]
    }
   ],
   "warmup": [
    {
     "name": "Saltos de estrella suaves o trote en el lugar",
     "dur": 60,
     "img": "jumping_jack"
    },
    {
     "name": "Sentadillas al aire lentas",
     "dur": 60,
     "img": "air_squat"
    },
    {
     "name": "Círculos de brazos (10 adelante, 10 atrás)",
     "dur": 30,
     "img": "arm_circles"
    },
    {
     "name": "Círculos de muñeca",
     "dur": 30,
     "img": "wrist_circles"
    },
    {
     "name": "Balanceos de pierna adelante-atrás y laterales × 10 por lado",
     "dur": 60,
     "img": null
    },
    {
     "name": "Puentes de glúteo con pausa × 10",
     "dur": 30,
     "img": "glute_bridge"
    },
    {
     "name": "Gato-camello × 8",
     "dur": 30,
     "img": "cat"
    }
   ],
   "cooldown": [
    {
     "name": "Flexor de cadera en zancada, 30 s por lado",
     "img": "hip_flexor"
    },
    {
     "name": "Isquiotibiales: pierna estirada hacia arriba, 30 s por lado",
     "img": "hamstring_stretch"
    },
    {
     "name": "Postura del niño, 30 s",
     "img": "childs_pose"
    }
   ]
  },
  {
   "code": "F2",
   "name": "Fase 2 · Progresión",
   "days": 0,
   "gap": 0,
   "elbow": false,
   "zone": "",
   "rir": "1–2",
   "desc": "Variantes más difíciles y un poco más de volumen. Sube la dificultad de cada ejercicio cuando llegues al tope de repeticiones.",
   "criteria": "",
   "sessions": [
    {
     "code": "F2-A",
     "name": "Cuerpo completo A",
     "weekdays": [
      1,
      5
     ],
     "upper": true,
     "focus": "Búlgara, flexiones, puente a una pierna y core",
     "blocks": [
      {
       "label": "Superserie 1",
       "type": "ss",
       "rounds": 3,
       "items": [
        {
         "id": "sentadilla-bulgara-sin-peso",
         "name": "Sentadilla búlgara sin peso",
         "type": "reps",
         "sets": 3,
         "range": [
          8,
          12
         ],
         "perLeg": true,
         "rest": 75,
         "load": true,
         "img": "bulgarian",
         "muscles": "Cuádriceps, glúteos",
         "tips": "Pie de atrás sobre una silla. Baja hasta casi tocar el suelo con la rodilla y sube empujando con el talón de adelante.",
         "easier": "Zancada normal.",
         "harder": "Mochila puesta.",
         "safety": ""
        },
        {
         "id": "flexiones-en-suelo",
         "name": "Flexiones en suelo",
         "type": "reps",
         "sets": 3,
         "range": [
          6,
          12
         ],
         "perLeg": false,
         "rest": 75,
         "load": false,
         "img": "pushup",
         "muscles": "Pecho, tríceps, hombro",
         "tips": "Cuerpo recto, codos a unos 45° del cuerpo. Baja el pecho casi al suelo y sube.",
         "easier": "Flexiones inclinadas.",
         "harder": "Pies en una silla.",
         "safety": ""
        }
       ]
      },
      {
       "label": "Superserie 2",
       "type": "ss",
       "rounds": 3,
       "items": [
        {
         "id": "puente-de-gluteo-a-una-pierna",
         "name": "Puente de glúteo a una pierna",
         "type": "reps",
         "sets": 3,
         "range": [
          10,
          15
         ],
         "perLeg": true,
         "rest": 60,
         "load": false,
         "img": "sl_bridge",
         "muscles": "Glúteos, isquiotibiales",
         "tips": "Una pierna estirada al aire, sube la cadera con la otra. Pausa de 2 s arriba.",
         "easier": "Con las dos piernas.",
         "harder": "Espalda alta en un sillón.",
         "safety": ""
        },
        {
         "id": "superman",
         "name": "Superman",
         "type": "reps",
         "sets": 3,
         "range": [
          12,
          15
         ],
         "perLeg": false,
         "rest": 60,
         "load": false,
         "img": "superman",
         "muscles": "Espalda baja, glúteos, espalda alta",
         "tips": "Boca abajo, despega del suelo brazos y piernas a la vez, mirando al suelo. Pausa de 2 s arriba.",
         "easier": "Solo brazos o solo piernas.",
         "harder": "Pausa de 4 s arriba.",
         "safety": ""
        }
       ]
      },
      {
       "label": "Superserie 3",
       "type": "ss",
       "rounds": 3,
       "items": [
        {
         "id": "plancha-en-antebrazos",
         "name": "Plancha en antebrazos",
         "type": "time",
         "sets": 3,
         "range": [
          30,
          45
         ],
         "perLeg": false,
         "rest": 45,
         "load": false,
         "img": "plank",
         "muscles": "Abdomen, core",
         "tips": "Codos bajo los hombros, cuerpo recto de cabeza a talones. Aprieta glúteos y abdomen; no dejes caer la cadera.",
         "easier": "Con las rodillas apoyadas.",
         "harder": "Levanta un pie a la vez.",
         "safety": ""
        },
        {
         "id": "abdominal-bicicleta",
         "name": "Abdominal bicicleta",
         "type": "reps",
         "sets": 3,
         "range": [
          12,
          20
         ],
         "perLeg": false,
         "rest": 45,
         "load": false,
         "img": "bicycle_crunch",
         "muscles": "Abdomen, oblicuos",
         "tips": "Lleva el codo hacia la rodilla contraria, lento y sin tirar del cuello. Reps totales.",
         "easier": "Sin despegar los hombros.",
         "harder": "Más lento.",
         "safety": ""
        }
       ]
      }
     ]
    },
    {
     "code": "F2-B",
     "name": "Cuerpo completo B",
     "weekdays": [
      3
     ],
     "upper": true,
     "focus": "Zancadas, flexiones abiertas, peso muerto a una pierna y core",
     "blocks": [
      {
       "label": "Superserie 1",
       "type": "ss",
       "rounds": 3,
       "items": [
        {
         "id": "zancadas-sin-peso",
         "name": "Zancadas sin peso",
         "type": "reps",
         "sets": 3,
         "range": [
          10,
          12
         ],
         "perLeg": true,
         "rest": 75,
         "load": false,
         "img": "walking_lunge",
         "muscles": "Cuádriceps, glúteos",
         "tips": "Paso largo, baja hasta que ambas rodillas queden a 90° y la de atrás casi toque el suelo. Torso derecho.",
         "easier": "Zancada atrás apoyándote en una pared.",
         "harder": "Bajada de 3 s o con una mochila puesta.",
         "safety": ""
        },
        {
         "id": "flexiones-con-manos-abiertas",
         "name": "Flexiones con manos abiertas",
         "type": "reps",
         "sets": 3,
         "range": [
          6,
          12
         ],
         "perLeg": false,
         "rest": 75,
         "load": false,
         "img": "wide_pushup",
         "muscles": "Pecho, hombro",
         "tips": "Manos más anchas que los hombros, cuerpo recto.",
         "easier": "Inclinadas en una mesa.",
         "harder": "Bajada de 3 s.",
         "safety": ""
        }
       ]
      },
      {
       "label": "Superserie 2",
       "type": "ss",
       "rounds": 3,
       "items": [
        {
         "id": "peso-muerto-a-una-pierna-sin-peso",
         "name": "Peso muerto a una pierna sin peso",
         "type": "reps",
         "sets": 3,
         "range": [
          8,
          12
         ],
         "perLeg": true,
         "rest": 60,
         "load": true,
         "img": "sl_rdl",
         "muscles": "Isquiotibiales, glúteos",
         "tips": "De pie en una pierna, lleva la cadera atrás e inclina el tronco con la espalda recta hasta sentir el estiramiento.",
         "easier": "Apoya una mano en la pared.",
         "harder": "Mochila en la mano contraria.",
         "safety": ""
        },
        {
         "id": "dead-bug",
         "name": "Dead bug",
         "type": "reps",
         "sets": 3,
         "range": [
          8,
          12
         ],
         "perLeg": true,
         "rest": 60,
         "load": false,
         "img": "deadbug",
         "muscles": "Core profundo",
         "tips": "Boca arriba, zona lumbar pegada al suelo. Estira brazo y pierna contrarios exhalando. Reps por lado.",
         "easier": "Mueve solo las piernas.",
         "harder": "Pausa de 3 s estirado.",
         "safety": ""
        }
       ]
      },
      {
       "label": "Superserie 3",
       "type": "ss",
       "rounds": 3,
       "items": [
        {
         "id": "plancha-lateral",
         "name": "Plancha lateral",
         "type": "time",
         "sets": 3,
         "range": [
          20,
          30
         ],
         "perLeg": true,
         "rest": 45,
         "load": false,
         "img": "side_plank",
         "muscles": "Oblicuos, glúteo medio",
         "tips": "Codo bajo el hombro y cuerpo recto. Segundos por lado.",
         "easier": "Con la rodilla de abajo apoyada.",
         "harder": "Levanta la pierna de arriba.",
         "safety": ""
        },
        {
         "id": "crunch-inverso",
         "name": "Crunch inverso",
         "type": "reps",
         "sets": 3,
         "range": [
          10,
          15
         ],
         "perLeg": false,
         "rest": 45,
         "load": false,
         "img": "reverse_crunch",
         "muscles": "Abdomen",
         "tips": "Lleva las rodillas al pecho y despega la cadera del suelo enrollando la columna.",
         "easier": "Rango más corto.",
         "harder": "Pausa de 2 s arriba.",
         "safety": ""
        }
       ]
      }
     ]
    }
   ],
   "warmup": [
    {
     "name": "Saltos de estrella suaves o trote en el lugar",
     "dur": 60,
     "img": "jumping_jack"
    },
    {
     "name": "Sentadillas al aire lentas",
     "dur": 60,
     "img": "air_squat"
    },
    {
     "name": "Círculos de brazos (10 adelante, 10 atrás)",
     "dur": 30,
     "img": "arm_circles"
    },
    {
     "name": "Círculos de muñeca",
     "dur": 30,
     "img": "wrist_circles"
    },
    {
     "name": "Balanceos de pierna adelante-atrás y laterales × 10 por lado",
     "dur": 60,
     "img": null
    },
    {
     "name": "Puentes de glúteo con pausa × 10",
     "dur": 30,
     "img": "glute_bridge"
    },
    {
     "name": "Gato-camello × 8",
     "dur": 30,
     "img": "cat"
    }
   ],
   "cooldown": [
    {
     "name": "Flexor de cadera en zancada, 30 s por lado",
     "img": "hip_flexor"
    },
    {
     "name": "Isquiotibiales: pierna estirada hacia arriba, 30 s por lado",
     "img": "hamstring_stretch"
    },
    {
     "name": "Postura del niño, 30 s",
     "img": "childs_pose"
    }
   ]
  }
 ]
};
window.PHOTO_KEYS = ["air_squat", "arm_circles", "band_curl", "band_good_morning", "band_lateral_raise", "band_pullup", "band_triceps", "bench_dips", "bicycle_crunch", "box_pistol", "bulgarian", "calf_raise", "cat", "childs_pose", "chinup", "crunch", "db_bench_press", "db_bent_row", "db_curl", "db_floor_press", "db_fly", "db_lunge", "db_rdl", "db_rear_lunge", "db_row", "db_shoulder_press", "db_squat", "db_triceps_ext", "deadbug", "decline_pushup", "diamond", "dips", "dips_chest", "elbow_circles", "facepull", "glute_bridge", "goblet_squat", "hammer_curl", "hamstring_stretch", "hanging_raise", "hip_flexor", "hip_thrust", "incline_pushup", "inverted_row", "jump_rope", "jumping_jack", "kb_swing", "knee_tuck", "lateral_raise", "leg_raise", "monster_walk", "mountain_climber", "nordic", "pallof", "plank", "pull_apart", "pullups", "pushup", "quad_stretch", "reverse_crunch", "russian_twist", "scap_pull", "side_plank", "sl_bridge", "sl_rdl", "slider_curl", "stepup", "superman", "trx_fallout", "trx_knee_tuck", "trx_pushup", "trx_row", "trx_split_squat", "tuck_lsit", "walking_lunge", "wide_pushup", "wrist_circles"];
