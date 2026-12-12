/**
 * Centros acreditados por JCI con el acompañamiento de Consultoría Salqualis.
 *
 * Cada centro: { nombre, detalle?, lugar? }
 *  - nombre:  nombre del centro (se muestra destacado)
 *  - detalle: grupo, servicio de salud o tipo de centro (opcional)
 *  - lugar:   ciudad / provincia (opcional)
 *
 * enterprise: grupos con acreditación JCI "Enterprise" (no cuentan como centro).
 * vista: centro y zoom del mapa al desplegar el país.
 */
export const paisesAcred = [
  {
    id: "spain",
    country: "España",
    vista: { lat: 40.0, lng: -3.7, zoom: 5 },
    centers: [
      { nombre: "Hospital Universitario Gregorio Marañón. Hospital Materno-infantil", detalle: "SERMAS", lugar: "Madrid" },
      { nombre: "Hospital General Universitario de Villalba", lugar: "Comunidad de Madrid" },
      { nombre: "Hospital Universitario Rey Juan Carlos de Móstoles", lugar: "Comunidad de Madrid" },
      { nombre: "Hospital Universitario General de Cataluña", detalle: "Grupo Quirón Salud", lugar: "San Cugat del Vallés, Barcelona" },
      { nombre: "Hospital Universitario de Cruces", detalle: "Osakidetza", lugar: "Baracaldo, Vizcaya" },
      { nombre: "Hospital del Alto Deba", detalle: "Osakidetza", lugar: "Mondragón, Guipúzcoa" },
      { nombre: "Hospital Universitario Costa del Sol", detalle: "SAS", lugar: "Marbella, Málaga" },
      { nombre: "Clínica Universitaria Fundación Jiménez Díaz", detalle: "Grupo Quirón", lugar: "Madrid" },
      { nombre: "Hospital Universitario Quirón Pozuelo de Alarcón", lugar: "Madrid" },
      { nombre: "Hospital Clínica Dexeus Quirón", lugar: "Barcelona" },
      { nombre: "Hospital Quirón Córdoba", lugar: "Córdoba" },
      { nombre: "Hospital Teknon Quirón", lugar: "Barcelona" },
      { nombre: "Hospital Quirón Barcelona", lugar: "Barcelona" },
      { nombre: "Hospital Quirón Torrevieja", lugar: "Alicante" },
      { nombre: "Hospital Universitario Quirón La Luz", lugar: "Madrid" },
      { nombre: "Hospital La Zarzuela", detalle: "BUPA-Sanitas", lugar: "Madrid" },
      { nombre: "Hospital La Moraleja", detalle: "BUPA-Sanitas", lugar: "Madrid" },
      { nombre: "Hospital CIMA", detalle: "BUPA-Sanitas", lugar: "Barcelona" },
      { nombre: "Hospital Nuestra Señora del Mar", detalle: "BUPA-Sanitas", lugar: "Madrid" },
      { nombre: "Hospital Vithas Xanit Internacional", lugar: "Benalmádena, Málaga" },
      { nombre: "Hospital Vithas Almería", lugar: "Almería" },
      { nombre: "Hospital Vithas Granada", lugar: "Granada" },
      { nombre: "Hospital Vithas Nuestra Señora de América", lugar: "Madrid" },
      { nombre: "Hospital Zorrotzaurre", lugar: "Bilbao, Vizcaya" },
      { nombre: "Hospital Clínica Benidorm", lugar: "Alicante" },
      { nombre: "Clínica Universitaria de Navarra", lugar: "Pamplona" },
      { nombre: "Clínica Universitaria de Navarra", lugar: "Madrid" },
      { nombre: "Clínica Servidigest", lugar: "Barcelona" },
      { nombre: "Clínica Emby", detalle: "Clínica de reproducción asistida", lugar: "Oviedo, Asturias" },
      { nombre: "Centro de Salud Oñati", detalle: "Osakidetza", lugar: "Guipúzcoa" },
      { nombre: "Centro de Salud El Llano", detalle: "SESPA", lugar: "Asturias" },
      { nombre: "Residencia Geriátrica Montsacopa", detalle: "GAAVOL", lugar: "Olot, Girona" },
      { nombre: "Centro Residencial Alameda", detalle: "Sanitas Mayores", lugar: "Madrid" },
      { nombre: "Servicio de atención a domicilio Hospital Gregorio Marañón", detalle: "SERMAS", lugar: "Madrid" }
    ],
    enterprise: ["Grupo Quirón", "Grupo Vithas"]
  },
  {
    id: "peru",
    country: "Perú",
    vista: { lat: -12.08, lng: -77.02, zoom: 10 },
    centers: [
      { nombre: "Hospital Alberto Barton", detalle: "Grupo Ibt", lugar: "El Callao" },
      { nombre: "Hospital Guillermo Kaelin", detalle: "Grupo Ibt", lugar: "Villa María del Triunfo, Lima" },
      { nombre: "Clínica San Pablo Surco", detalle: "Grupo San Pablo", lugar: "Lima" },
      { nombre: "Clínica Jesús del Norte", detalle: "Grupo San Pablo", lugar: "Lima" },
      { nombre: "Clínica San Gabriel", detalle: "Grupo San Pablo", lugar: "Lima" },
      { nombre: "Clínica Ricardo Palma", lugar: "Lima" },
      { nombre: "Policlínico Alberto Barton", detalle: "Grupo Ibt", lugar: "El Callao" },
      { nombre: "Policlínico Guillermo Kaelin", detalle: "Grupo Ibt", lugar: "Villa María del Triunfo, Lima" },
      { nombre: "Servicios de atención a domicilio", detalle: "Grupo Ibt" }
    ]
  },
  {
    id: "colombia",
    country: "Colombia",
    vista: { lat: 4.71, lng: -74.05, zoom: 11 },
    centers: [
      { nombre: "Clínica Reina Sofía", detalle: "Grupo Colsanitas, Keralty", lugar: "Bogotá" },
      { nombre: "Clínica Pediátrica Colsanitas", detalle: "Grupo Colsanitas, Keralty", lugar: "Bogotá" },
      { nombre: "Centro ambulatorio Colsanitas", detalle: "Grupo Colsanitas, Keralty", lugar: "Bogotá" }
    ]
  },
  {
    id: "chile",
    country: "Chile",
    vista: { lat: -33.54, lng: -70.63, zoom: 11 },
    centers: [
      { nombre: "Servicio de atención a domicilio Hospital Padre Hurtado", detalle: "Servicio de Salud Sur Oriente", lugar: "Santiago de Chile" }
    ]
  }
];
