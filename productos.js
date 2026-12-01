/* =====================================================================
   NEXUS STREAMING · ARCHIVO DE PRODUCTOS (el único que necesitas editar)
   ---------------------------------------------------------------------
   • Cambiar un precio:      edita el número en  precio:
   • Marcar AGOTADO:         cambia  agotado:false  por  agotado:true
   • Volver a DISPONIBLE:    cambia  agotado:true  por  agotado:false
   • Destacar en portada:    destacado:true / false
   • Agregar un producto:    copia una línea completa, cámbiale el id (único,
     sin espacios), la categoría (cat), nombre, detalle, precio y logo.
     Si el logo no existe, se muestra una insignia con las iniciales.
   • Quitar un producto:     borra su línea.
   Después de editar, sube este archivo a GitHub (Commit changes).
   ===================================================================== */
const TIENDA={nombre:"NEXUS STREAMING", whatsapp:"51934868161", moneda:"S/"};

const CATEGORIAS=[
  {id:"streaming", nombre:"Streaming"},
  {id:"tv", nombre:"TV e IPTV"},
  {id:"apps", nombre:"Aplicaciones"},
  {id:"freefire", nombre:"Free Fire"}
];

const PRODUCTOS=[
  {id:"netflix-4k", cat:"streaming", nombre:"Netflix", detalle:"4K", precio:15, logo:"netflix", agotado:false, destacado:true},
  {id:"disney-standard", cat:"streaming", nombre:"Disney+", detalle:"Standard", precio:5, logo:"disney", agotado:false, destacado:false},
  {id:"disney-premium", cat:"streaming", nombre:"Disney+", detalle:"Premium", precio:7, logo:"disney", agotado:false, destacado:true},
  {id:"prime-video", cat:"streaming", nombre:"Prime Video", detalle:"", precio:6, logo:"prime", agotado:false, destacado:true},
  {id:"max-standard", cat:"streaming", nombre:"Max", detalle:"Standard", precio:5, logo:"max", agotado:false, destacado:false},
  {id:"max-platino", cat:"streaming", nombre:"Max", detalle:"Platino", precio:6, logo:"max", agotado:false, destacado:true},
  {id:"crunchyroll", cat:"streaming", nombre:"Crunchyroll", detalle:"", precio:5, logo:"crunchyroll", agotado:false, destacado:true},
  {id:"paramount", cat:"streaming", nombre:"Paramount+", detalle:"", precio:8, logo:"paramount", agotado:false, destacado:false},
  {id:"vix-premium", cat:"streaming", nombre:"ViX", detalle:"Premium", precio:4, logo:"vix", agotado:false, destacado:false},
  {id:"viki-rakuten", cat:"streaming", nombre:"Viki Rakuten", detalle:"", precio:5, logo:"viki", agotado:false, destacado:false},
  {id:"apple-tv-mls", cat:"streaming", nombre:"Apple TV+", detalle:"+ MLS", precio:5, logo:"apple", agotado:false, destacado:false},
  {id:"universal", cat:"streaming", nombre:"Universal+", detalle:"", precio:5, logo:"universal", agotado:false, destacado:false},
  {id:"movistar-play-l1-max", cat:"streaming", nombre:"Movistar Play", detalle:"+ L1 MAX", precio:23, logo:"movistar", agotado:false, destacado:false},
  {id:"iptv-1-dispositivo", cat:"tv", nombre:"IPTV", detalle:"1 dispositivo", precio:5, logo:"iptv", agotado:false, destacado:false},
  {id:"ibo-player-12-meses", cat:"tv", nombre:"IBO Player", detalle:"12 meses", precio:13, logo:"ibo", agotado:false, destacado:false},
  {id:"flujo-tv-1-mes", cat:"tv", nombre:"Flujo TV", detalle:"1 mes", precio:10, logo:"flujo", agotado:false, destacado:false},
  {id:"oleada-tv", cat:"tv", nombre:"Oleada TV", detalle:"", precio:8, logo:"oleada", agotado:false, destacado:false},
  {id:"tv-latino", cat:"tv", nombre:"TV Latino", detalle:"", precio:6, logo:"tvlatino", agotado:false, destacado:false},
  {id:"plex-1-dispositivo", cat:"tv", nombre:"Plex", detalle:"1 dispositivo", precio:7, logo:"plex", agotado:false, destacado:false},
  {id:"max-player-1-dispositivo", cat:"tv", nombre:"Max Player", detalle:"1 dispositivo", precio:7, logo:"maxplayer", agotado:false, destacado:false},
  {id:"max-player-4-dispositivos", cat:"tv", nombre:"Max Player", detalle:"4 dispositivos", precio:17, logo:"maxplayer", agotado:false, destacado:false},
  {id:"dgo-l1-max-exclusivo", cat:"tv", nombre:"DGO + L1 MAX", detalle:"Exclusivo", precio:22, logo:"dgo", agotado:false, destacado:false},
  {id:"dgo-l1-max-no-exclusivo", cat:"tv", nombre:"DGO + L1 MAX", detalle:"No exclusivo", precio:15, logo:"dgo", agotado:false, destacado:false},
  {id:"capcut-pro-30-dias", cat:"apps", nombre:"CapCut Pro", detalle:"30 días", precio:19, logo:"capcut", agotado:false, destacado:false},
  {id:"capcut-pro-7-dias", cat:"apps", nombre:"CapCut Pro", detalle:"7 días", precio:5.50, logo:"capcut", agotado:false, destacado:false},
  {id:"canva-12-meses", cat:"apps", nombre:"Canva", detalle:"12 meses", precio:7, logo:"canva", agotado:false, destacado:true},
  {id:"canva-6-meses", cat:"apps", nombre:"Canva", detalle:"6 meses", precio:6, logo:"canva", agotado:false, destacado:false},
  {id:"chatgpt-perfil-compartido", cat:"apps", nombre:"ChatGPT", detalle:"Perfil compartido", precio:11, logo:"chatgpt", agotado:false, destacado:false},
  {id:"autodesk-12-meses", cat:"apps", nombre:"Autodesk", detalle:"12 meses", precio:13, logo:"autodesk", agotado:false, destacado:false},
  {id:"surfshark-1-mes", cat:"apps", nombre:"Surfshark", detalle:"1 mes", precio:11, logo:"surfshark", agotado:false, destacado:false},
  {id:"microsoft-365-12-meses", cat:"apps", nombre:"Microsoft 365", detalle:"12 meses", precio:20, logo:"microsoft365", agotado:false, destacado:false},
  {id:"numero-virtual", cat:"apps", nombre:"Número virtual", detalle:"", precio:18, logo:"numero", agotado:false, destacado:false},
  {id:"busca-personas", cat:"apps", nombre:"Busca Personas", detalle:"", precio:5, logo:"buscapersonas", agotado:false, destacado:false},
  {id:"youtube-activacion-tv", cat:"apps", nombre:"YouTube", detalle:"Activación TV", precio:5, logo:"youtube", agotado:false, destacado:false},
  {id:"free-fire-110-diamantes", cat:"freefire", nombre:"Free Fire", detalle:"110 diamantes", precio:3.90, logo:"freefire", agotado:false, destacado:false},
  {id:"free-fire-341-diamantes", cat:"freefire", nombre:"Free Fire", detalle:"341 diamantes", precio:9.50, logo:"freefire", agotado:false, destacado:false},
  {id:"free-fire-572-diamantes", cat:"freefire", nombre:"Free Fire", detalle:"572 diamantes", precio:15, logo:"freefire", agotado:false, destacado:false},
  {id:"free-fire-1-166-diamantes", cat:"freefire", nombre:"Free Fire", detalle:"1,166 diamantes", precio:34, logo:"freefire", agotado:false, destacado:false},
  {id:"free-fire-2-398-diamantes", cat:"freefire", nombre:"Free Fire", detalle:"2,398 diamantes", precio:65, logo:"freefire", agotado:false, destacado:false},
  {id:"free-fire-6-160-diamantes", cat:"freefire", nombre:"Free Fire", detalle:"6,160 diamantes", precio:160, logo:"freefire", agotado:false, destacado:false},
];

/* COMBOS: lista de ids de productos. Si dejas precio:null, el precio es la
   suma automática de los productos. Para un precio especial escribe un número.
   Un combo se muestra AGOTADO si alguno de sus productos está agotado.
   (Estos tres son ejemplos armados solo con productos y precios existentes.) */
const COMBOS=[
  {id:"combo-netflix-disney", nombre:"Combo Netflix + Disney+", items:["netflix-4k","disney-premium"], precio:null, agotado:false},
  {id:"combo-streaming-full", nombre:"Combo Streaming Full", items:["netflix-4k","disney-premium","prime-video","max-platino"], precio:null, agotado:false},
  {id:"combo-creador", nombre:"Combo Creador", items:["capcut-pro-30-dias","canva-12-meses"], precio:null, agotado:false}
];

/* PROMOCIONES de la portada (puedes cambiar o borrar). */
const PROMOS=[
  {titulo:"¡Feliz Navidad!", texto:"Que la magia de la Navidad te llene de entretenimiento", boton:"Ver catálogo", enlace:"#catalogo"},
  {titulo:"Arma tu combo", texto:"Varios servicios en un solo pedido", boton:"Ver combos", enlace:"#combos"}
];

/* REDES SOCIALES: solo se muestra "por consultar" (no se publican costos). */
const REDES={mostrar:true, texto:"Precios por consultar."};

/* No borres esta línea */
window.NX={TIENDA,CATEGORIAS,PRODUCTOS,COMBOS,PROMOS,REDES};
