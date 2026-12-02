// Tus proyectos. Para agregar uno nuevo, copia un bloque { ... } y cambia los datos.
// Las rutas de fotos y videos son relativas a la carpeta "public".
export const projects = [
  {
    "id": 1,
    "cats": [
      "freelance",
      "web"
    ],
    "tagClass": "tag-codigo",
    "badge": "Destacado",
    "tag": "Web · RA · Freelance",
    "title": "Rines en 3D con realidad aumentada",
    "desc": "Aplicación web desarrollada para un cliente que fabrica rines. Permite visualizar dos rines en 3D y personalizarlos con los colores y efectos diamantados disponibles en la empresa, con un visor de realidad aumentada integrado en HTML para ver cómo quedarían en la vida real.",
    "mediaClass": "media-contain",
    "media": [
      {
        "type": "video",
        "src": "Rines/videoRines.mp4",
        "auto": true,
        "loop": true
      }
    ]
  },
  {
    "id": 2,
    "cats": [
      "freelance",
      "web"
    ],
    "tagClass": "tag-codigo",
    "badge": "Destacado",
    "tag": "Web · Freelance",
    "title": "Espacios & Estructuras",
    "desc": "Página web tipo presentación interactiva para una empresa de ingeniería civil y arquitectura de Cali, pensada para exponer sus proyectos sobre todo desde el celular. Paleta beige con los azules del logo, publicada en GitHub Pages.",
    "mediaClass": "media-contain",
    "media": [
      {
        "type": "img",
        "src": "estructuras/estructuras.png",
        "alt": "Página de Espacios y Estructuras vista en celular"
      }
    ],
    "link": {
      "href": "https://pagina143.github.io/espacios-y-estructuras/",
      "label": "Ver página en vivo"
    }
  },
  {
    "id": 3,
    "cats": [
      "freelance",
      "web"
    ],
    "tagClass": "tag-codigo",
    "badge": "Destacado",
    "tag": "Web · QR · Freelance",
    "title": "Carta digital con QR para discoteca",
    "desc": "QR fijo para las mesas, con logos y mensaje de bienvenida, que lleva a la carta de precios.",
    "mediaClass": "media-contain media-tall",
    "media": [
      {
        "type": "img",
        "src": "QR/qr.png",
        "alt": "Carta digital y código QR para las mesas"
      }
    ]
  },
  {
    "id": 4,
    "cats": [
      "freelance"
    ],
    "tagClass": "tag-3d",
    "badge": "",
    "tag": "3D · Freelance",
    "title": "Modelos 3D por encargo",
    "desc": "Tres figuras modeladas en Blender para un cliente externo.",
    "mediaClass": "mini-carousel",
    "media": [
      {
        "type": "img",
        "src": "BLENDER/Tio_rico.png",
        "alt": "Figura 3D de Tío Rico modelada en Blender"
      },
      {
        "type": "img",
        "src": "BLENDER/caballo.png",
        "alt": "Busto de caballo en 3D modelado en Blender"
      },
      {
        "type": "img",
        "src": "BLENDER/nino.png",
        "alt": "Figura 3D de Piolín modelada en Blender"
      }
    ],
    "solo": true
  },
  {
    "id": 5,
    "cats": [
      "nube"
    ],
    "tagClass": "tag-hardware",
    "badge": "Destacado",
    "tag": "Nube · DevOps",
    "title": "Plataforma DevOps con CI/CD (Proyecto grupal)",
    "desc": "Plataforma DevOps de extremo a extremo con integración continua en GitHub Actions, ramas protegidas, contenedores y monitoreo, trabajada en un equipo de 4. Mi parte fue la integración continua y la comparación de tiempos entre el proceso manual y el automatizado.",
    "mediaClass": "media-contain",
    "media": [
      {
        "type": "img",
        "src": "nube/portada.png",
        "alt": "Portada de la presentación de la plataforma DevOps"
      }
    ],
    "link": {
      "href": "nube/devops.pdf",
      "label": "Ver presentación (PDF)"
    }
  },
  {
    "id": 6,
    "cats": [
      "juegos"
    ],
    "tagClass": "tag-3d",
    "badge": "Destacado",
    "tag": "Videojuego · Unity",
    "title": "Ecos del Origen: Territorio Misak (Proyecto grupal)",
    "desc": "Videojuego en equipo para tablet con narrativa cultural del pueblo Misak. Desarrollé la mecánica de batir hierbas moviendo el celular y el tejido de la mochila wasr del Nivel 2, y preparé las imágenes del Nivel 3.",
    "mediaClass": "media-contain",
    "media": [
      {
        "type": "video",
        "src": "misak/juegomisak.mp4",
        "controls": true
      }
    ]
  },
  {
    "id": 7,
    "cats": [
      "ia"
    ],
    "tagClass": "tag-redes",
    "badge": "",
    "tag": "Procesamiento de imágenes + CNN",
    "title": "Detección de huecos y basura (Proyecto grupal)",
    "desc": "SafeRoute es una aplicación web que permite clasificar el estado de una calle (Calle Buena, Grietas o Huecos) mediante una red neuronal CNN y detectar anomalías con un modelo YOLO.",
    "mediaClass": "media-contain",
    "media": [
      {
        "type": "video",
        "src": "huecos/huecos.mp4",
        "auto": true,
        "loop": true
      }
    ]
  },
  {
    "id": 8,
    "cats": [
      "nube"
    ],
    "tagClass": "tag-hardware",
    "badge": "",
    "tag": "Nube · Docker · Consul",
    "title": "Micro Proyecto 1: microservicios (Trabajo grupal)",
    "desc": "Sitio de administración de usuarios, productos y órdenes de compra. Completé el microservicio de órdenes con persistencia desacoplada, empaqueté los servicios con Docker y Docker Compose, y usé Consul para el descubrimiento dinámico de servicios.",
    "mediaClass": "media-contain",
    "media": [
      {
        "type": "video",
        "src": "nube/microproyecto1.mp4",
        "controls": true
      }
    ],
    "link": {
      "href": "https://github.com/xcamilaavila/microwebAppBase-computacion-nube-parcial1",
      "label": "Ver repositorio"
    }
  },
  {
    "id": 9,
    "cats": [
      "ia"
    ],
    "tagClass": "tag-redes",
    "badge": "",
    "tag": "IA · Embebidos",
    "title": "Sistemas embebidos con TinyML (Proyecto grupal)",
    "desc": "Tres sistemas embebidos con TinyML aplicados a terapia y asistencia. El primero reconoce gestos en el aire con un Arduino y sensores inerciales para entrenar motricidad; el segundo, R-Speech, evalúa la pronunciación de la letra \"R\" mediante reconocimiento de voz; el tercero, SmartVision, usa visión artificial en una Raspberry Pi para asistir a personas con discapacidad visual.",
    "mediaClass": "mini-carousel",
    "media": [
      {
        "type": "video",
        "src": "IA/videoia.mp4",
        "auto": true,
        "loop": true
      },
      {
        "type": "img",
        "src": "IA/imagen5.jpeg",
        "alt": "Sistema embebido, vista 1"
      },
      {
        "type": "img",
        "src": "IA/imagen6.jpeg",
        "alt": "Sistema embebido, vista 2"
      },
      {
        "type": "img",
        "src": "IA/imagen1.jpeg",
        "alt": "Sistema embebido, vista 3"
      },
      {
        "type": "img",
        "src": "IA/imagen2.jpeg",
        "alt": "Sistema embebido, vista 4"
      },
      {
        "type": "img",
        "src": "IA/imagen3.jpeg",
        "alt": "Sistema embebido, vista 5"
      },
      {
        "type": "img",
        "src": "IA/imagen4.jpeg",
        "alt": "Sistema embebido, vista 6"
      },
      {
        "type": "img",
        "src": "IA/imagen10.jpeg",
        "alt": "Sistema embebido, vista 7"
      },
      {
        "type": "img",
        "src": "IA/imagen7.jpeg",
        "alt": "Sistema embebido, vista 8"
      },
      {
        "type": "img",
        "src": "IA/imagen8.jpeg",
        "alt": "Sistema embebido, vista 9"
      },
      {
        "type": "img",
        "src": "IA/imagen9.jpeg",
        "alt": "Sistema embebido, vista 10"
      },
      {
        "type": "video",
        "src": "IA/videoia3.mp4",
        "auto": true,
        "loop": true
      }
    ]
  },
  {
    "id": 10,
    "cats": [
      "nube"
    ],
    "tagClass": "tag-hardware",
    "badge": "",
    "tag": "Nube · Kubernetes",
    "title": "Micro Proyecto 2: contenedores en Kubernetes",
    "desc": "Los tres microservicios del Micro Proyecto 1 publicados como imágenes en Docker Hub y desplegados en Kubernetes sobre Azure (AKS), con Ingress de IP pública y escalado de réplicas.",
    "mediaClass": "media-contain media-tall",
    "media": [
      {
        "type": "img",
        "src": "nube/kubernetes.png",
        "alt": "Pods, servicios e Ingress de los microservicios corriendo en Azure AKS"
      }
    ]
  },
  {
    "id": 11,
    "cats": [
      "juegos"
    ],
    "tagClass": "tag-3d",
    "badge": "",
    "tag": "3D",
    "title": "Cocina de Fisher-Price y más diseños en 3D",
    "desc": "Modelado en Blender de una réplica de cocina de juguete Fisher-Price (la primera imagen es el juguete original que usé de referencia), junto con otros diseños 3D.",
    "mediaClass": "mini-carousel has-caption",
    "media": [
      {
        "type": "img",
        "src": "BLENDER/referencia_cocina.jpg",
        "alt": "Cocina de juguete Fisher-Price original, usada como referencia para el modelado",
        "caption": "Cocina real (referencia)"
      },
      {
        "type": "video",
        "src": "BLENDER/camilavideo0001-0240.mp4",
        "auto": true,
        "loop": true,
        "caption": "Mi modelo 3D en Blender"
      },
      {
        "type": "img",
        "src": "BLENDER/Diorama.png",
        "alt": "Diorama en 3D"
      },
      {
        "type": "img",
        "src": "BLENDER/Tio_rico.png",
        "alt": "Personaje Tío Rico en 3D"
      },
      {
        "type": "img",
        "src": "BLENDER/caballo.png",
        "alt": "Caballo en 3D"
      },
      {
        "type": "img",
        "src": "BLENDER/nino.png",
        "alt": "Niño en 3D"
      }
    ]
  },
  {
    "id": 12,
    "cats": [
      "juegos"
    ],
    "tagClass": "tag-3d",
    "badge": "",
    "tag": "Unity",
    "title": "Proyectos en Unity",
    "desc": "Recopilación de trabajos grupales e individuales desarrollados en Unity.",
    "mediaClass": "mini-carousel",
    "media": [
      {
        "type": "video",
        "src": "unity/unity.mp4",
        "auto": true,
        "loop": true
      },
      {
        "type": "video",
        "src": "unity/unity2.mp4",
        "auto": true,
        "loop": true
      },
      {
        "type": "video",
        "src": "unity/piki.mp4",
        "auto": true,
        "loop": true
      }
    ]
  },
  {
    "id": 13,
    "cats": [
      "web"
    ],
    "tagClass": "tag-codigo",
    "badge": "",
    "tag": "Web · Proyecto de clase",
    "title": "Proyecto web de clase (banco) y tienda en WordPress",
    "desc": "Dos proyectos web. El primero fue un ejercicio de clase en el que el profesor asignó un banco a cada estudiante para desarrollar su sitio con fines educativos, sin datos reales: backend en Node.js, login y registro de usuarios, contraseñas encriptadas con bcrypt y conexión a MySQL. El segundo es Velvet Glam, una tienda online en WordPress con WooCommerce, carrito de compras y cálculo dinámico de envío por zonas.",
    "mediaClass": "mini-carousel",
    "media": [
      {
        "type": "video",
        "src": "wordpress/wordpress.mp4",
        "auto": true,
        "loop": true
      },
      {
        "type": "video",
        "src": "bancolombia/bancolombia.mp4",
        "auto": true,
        "loop": true
      }
    ]
  },
  {
    "id": 14,
    "cats": [
      "web"
    ],
    "tagClass": "tag-hardware",
    "badge": "",
    "tag": "Redes",
    "title": "Redes: DNS y servicios web",
    "desc": "Servicios como DNS y web, y arquitecturas de aplicaciones distribuidas.",
    "mediaClass": "media-contain",
    "media": [
      {
        "type": "video",
        "src": "redes/0731.mp4",
        "auto": true,
        "loop": true
      }
    ]
  },
  {
    "id": 15,
    "cats": [
      "web"
    ],
    "tagClass": "tag-codigo",
    "badge": "",
    "tag": "Web · API REST · Académico",
    "title": "Club de lectura con API REST",
    "desc": "Aplicación web para gestionar un club de lectura, desarrollada en un proyecto de Bases de Datos. Permite administrar libros, retos de lectura, inscripciones, progreso y foros de conversación, con una API REST en Spring Boot conectada a MySQL y un front propio en HTML, CSS y JavaScript.",
    "mediaClass": "media-contain",
    "media": [
      {
        "type": "video",
        "src": "bd/bd.mp4",
        "auto": true,
        "loop": true
      }
    ]
  },
  {
    "id": 16,
    "cats": [
      "diseno"
    ],
    "tagClass": "tag-codigo",
    "badge": "",
    "tag": "Diseño UX/UI · App móvil · Figma",
    "title": "RAEEcoPoints: app para reciclar residuos electrónicos (Proyecto grupal)",
    "desc": "Proyecto grupal. Prototipo en Figma de una aplicación móvil que promueve el reciclaje de residuos electrónicos (RAEE) en Cali. Incluye un mapa de puntos de reciclaje, el escaneo del QR de las máquinas EcoPunto para desbloquear logros, historial de reciclaje, y una comunidad para publicar, guardar y calificar. Cuenta con su propio sistema de diseño: colores, tipografía Nunito, sombras e iconos.",
    "mediaClass": "mini-carousel has-caption",
    "media": [
      {
        "type": "video",
        "src": "raeecopoints/rae1.mp4",
        "auto": true,
        "loop": true,
        "caption": "Recorrido del prototipo"
      },
      {
        "type": "img",
        "src": "raeecopoints/inicio.png",
        "alt": "Pantalla de inicio de RAEEcoPoints",
        "caption": "Inicio: CO² ahorrado, partes del reciclaje y noticias"
      },
      {
        "type": "img",
        "src": "raeecopoints/mapa.png",
        "alt": "Mapa de puntos de reciclaje",
        "caption": "Mapa de puntos de reciclaje en Cali"
      },
      {
        "type": "img",
        "src": "raeecopoints/ecopunto.png",
        "alt": "Pantalla para escanear el QR de la máquina EcoPunto",
        "caption": "EcoPunto: escanea el QR de la máquina"
      },
      {
        "type": "img",
        "src": "raeecopoints/publicaciones.png",
        "alt": "Pantalla de publicaciones de la comunidad",
        "caption": "Publicaciones de la comunidad"
      }
    ]
  },
  {
    "id": 17,
    "cats": [
      "diseno"
    ],
    "tagClass": "tag-codigo",
    "badge": "",
    "tag": "Diseño UX/UI · Web · Figma",
    "title": "Rediseño web de Coomeva (Proyecto grupal)",
    "desc": "Proyecto grupal. Rediseño en Figma del sitio web de Coomeva, cooperativa colombiana de salud, finanzas y beneficios. Incluye el Home, la página de servicios y beneficios, Sobre nosotros y Contáctanos, un menú de accesibilidad y un sistema de diseño con tipografía, sombras y componentes.",
    "mediaClass": "mini-carousel has-caption",
    "media": [
      {
        "type": "video",
        "src": "coomeva/coomeva.mp4",
        "auto": true,
        "loop": true,
        "caption": "Recorrido por el rediseño"
      },
      {
        "type": "img",
        "src": "coomeva/home.jpg",
        "alt": "Rediseño del Home de Coomeva",
        "caption": "Home rediseñado"
      },
      {
        "type": "img",
        "src": "coomeva/servicios.jpg",
        "alt": "Rediseño de la página de servicios y beneficios de Coomeva",
        "caption": "Servicios y beneficios"
      },
      {
        "type": "img",
        "src": "coomeva/sobre-nosotros.jpg",
        "alt": "Rediseño de la página Sobre nosotros de Coomeva",
        "caption": "Sobre nosotros"
      }
    ]
  }
];
