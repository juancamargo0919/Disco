// Fotos reales de Openverse para la landing (Capa 8).
// Todas son CC0, CC BY o CC BY-SA: se pueden usar en un producto si ponemos el crédito.
export type Foto = {
  archivo: string;
  parte: string;
  alt: string;
  autor: string;
  licencia: string;
  licenciaUrl: string;
  fuente: string;
};

export const fotosEmprendimientos: Foto[] = [
  {
    archivo: "/fotos/01-galletas.jpg",
    parte: "Galletas y postres",
    alt: "Galletas con chips de chocolate recién horneadas",
    autor: "Kimberly Vardeman",
    licencia: "CC BY 2.0",
    licenciaUrl: "https://creativecommons.org/licenses/by/2.0/",
    fuente: "https://commons.wikimedia.org/w/index.php?curid=11622171",
  },
  {
    archivo: "/fotos/02-cupcakes.jpg",
    parte: "Repostería",
    alt: "Cupcakes de chocolate con crema de frambuesa",
    autor: "Whitney",
    licencia: "CC BY 2.0",
    licenciaUrl: "https://creativecommons.org/licenses/by/2.0/",
    fuente: "https://commons.wikimedia.org/wiki/Special:Redirect/page/10390035",
  },
  {
    archivo: "/fotos/03-accesorios.jpg",
    parte: "Accesorios",
    alt: "Collar de plata con tres perlas",
    autor: "W.carter",
    licencia: "CC BY-SA 4.0",
    licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    fuente: "https://commons.wikimedia.org/w/index.php?curid=145448407",
  },
  {
    archivo: "/fotos/04-jabones.jpg",
    parte: "Hecho a mano",
    alt: "Jabones artesanales de colores en cajitas",
    autor: "rawpixel",
    licencia: "CC0",
    licenciaUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    fuente: "https://www.rawpixel.com/image/3286046",
  },
  {
    archivo: "/fotos/05-tejidos.jpg",
    parte: "Tejidos",
    alt: "Ovillos de lana de muchos colores",
    autor: "rawpixel",
    licencia: "CC0",
    licenciaUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    fuente: "https://www.rawpixel.com/image/5924955",
  },
];
