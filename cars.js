
/* ==========================================
   VELTRIX MOTORS
   BANCO DE DADOS DE VEÍCULOS
========================================== */

const catalogo = [
    {
        marca: "Porsche",
        modelos: [
            "911 Carrera",
            "911 Carrera S",
            "911 Carrera GTS",
            "911 Turbo",
            "911 Turbo S",
            "911 GT3",
            "911 GT3 RS",
            "718 Cayman",
            "718 Cayman GT4 RS",
            "718 Boxster",
            "Panamera",
            "Panamera Turbo",
            "Cayenne",
            "Cayenne Turbo GT",
            "Macan",
            "Macan Electric",
            "Taycan",
            "Taycan Turbo S"
        ]
    },
    {
        marca: "BMW",
        modelos: [
            "M2",
            "M3 Competition",
            "M3 CS",
            "M4 Competition",
            "M4 CSL",
            "M5",
            "M5 CS",
            "M8 Competition",
            "M8 Gran Coupe",
            "i4 M50",
            "i5 M60",
            "i7 M70",
            "X5 M Competition",
            "X6 M Competition",
            "X7 M60i",
            "XM",
            "Z4 M40i",
            "M340i"
        ]
    },
    {
        marca: "Mercedes-Benz",
        modelos: [
            "A 200",
            "C 300",
            "C 43 AMG",
            "C 63 AMG",
            "E 300",
            "E 53 AMG",
            "E 63 AMG",
            "S 500",
            "S 580",
            "AMG GT",
            "AMG GT 63",
            "AMG GT R",
            "CLA 45 AMG",
            "GLC 300",
            "GLE 53 AMG",
            "GLE 63 AMG",
            "GLS 600 Maybach",
            "G 63 AMG"
        ]
    },
    {
        marca: "Audi",
        modelos: [
            "A3 Sedan",
            "A4",
            "A5 Sportback",
            "A6",
            "A7 Sportback",
            "A8",
            "Q3",
            "Q5",
            "Q7",
            "Q8",
            "Q8 e-tron",
            "RS 3",
            "RS 4 Avant",
            "RS 5 Sportback",
            "RS 6 Avant",
            "RS 7",
            "R8 V10",
            "e-tron GT"
        ]
    },
    {
        marca: "Lamborghini",
        modelos: [
            "Huracan",
            "Huracan EVO",
            "Huracan STO",
            "Huracan Tecnica",
            "Revuelto",
            "Aventador",
            "Aventador SVJ",
            "Urus",
            "Urus S",
            "Urus Performante",
            "Gallardo",
            "Murcielago",
            "Diablo",
            "Countach",
            "Sian",
            "Centenario",
            "Veneno",
            "Reventon"
        ]
    },
    {
        marca: "Ferrari",
        modelos: [
            "296 GTB",
            "296 GTS",
            "488 GTB",
            "488 Pista",
            "F8 Tributo",
            "F8 Spider",
            "812 Superfast",
            "812 Competizione",
            "SF90 Stradale",
            "SF90 Spider",
            "Roma",
            "Roma Spider",
            "Portofino M",
            "Purosangue",
            "LaFerrari",
            "F40",
            "F50",
            "Enzo Ferrari"
        ]
    },
    {
        marca: "McLaren",
        modelos: [
            "540C",
            "570S",
            "570GT",
            "600LT",
            "620R",
            "650S",
            "675LT",
            "720S",
            "750S",
            "765LT",
            "Artura",
            "GT",
            "P1",
            "Senna",
            "Speedtail",
            "Elva",
            "W1",
            "MP4-12C"
        ]
    },
    {
        marca: "Aston Martin",
        modelos: [
            "DB11",
            "DB12",
            "DBS Superleggera",
            "DBX",
            "DBX707",
            "Vantage",
            "Vantage Roadster",
            "Vanquish",
            "Valkyrie",
            "Valhalla",
            "One-77",
            "Rapide",
            "Virage",
            "DB9",
            "Vulcan",
            "Victor",
            "Valour",
            "Lagonda"
        ]
    },
    {
        marca: "Chevrolet",
        modelos: [
            "Camaro SS",
            "Camaro ZL1",
            "Corvette C7",
            "Corvette C8",
            "Corvette Stingray",
            "Corvette Z06",
            "Corvette ZR1",
            "Silverado High Country",
            "Silverado ZR2",
            "Tahoe",
            "Suburban",
            "Trailblazer",
            "Equinox",
            "Blazer",
            "Colorado ZR2",
            "Impala",
            "Chevelle SS",
            "Corvette E-Ray"
        ]
    },
    {
        marca: "Ford",
        modelos: [
            "Mustang GT",
            "Mustang Dark Horse",
            "Mustang Mach 1",
            "Mustang Shelby GT350",
            "Mustang Shelby GT500",
            "Mustang Mach-E",
            "F-150 Raptor",
            "F-150 Raptor R",
            "F-150 Platinum",
            "Bronco",
            "Bronco Raptor",
            "Explorer ST",
            "Edge ST",
            "Ranger Raptor",
            "GT",
            "GT40",
            "Focus RS",
            "Fiesta ST"
        ]
    },
    {
        marca: "Toyota",
        modelos: [
            "GR Supra",
            "GR86",
            "GR Corolla",
            "GR Yaris",
            "Camry",
            "Corolla",
            "Corolla GR-S",
            "Land Cruiser",
            "Land Cruiser Prado",
            "Hilux GR-S",
            "Hilux SRX",
            "RAV4",
            "RAV4 Hybrid",
            "Highlander",
            "Prius",
            "Crown",
            "4Runner",
            "Sequoia"
        ]
    },
    {
        marca: "Nissan",
        modelos: [
            "GT-R",
            "GT-R Nismo",
            "370Z",
            "350Z",
            "Z Performance",
            "Z Nismo",
            "Silvia S15",
            "Skyline R34",
            "Skyline R32",
            "Skyline R33",
            "240SX",
            "Sentra",
            "Altima",
            "Maxima",
            "Pathfinder",
            "Patrol",
            "Frontier",
            "Ariya"
        ]
    },
    {
        marca: "Land Rover",
        modelos: [
            "Range Rover",
            "Range Rover Sport",
            "Range Rover Velar",
            "Range Rover Evoque",
            "Defender 90",
            "Defender 110",
            "Defender 130",
            "Discovery",
            "Discovery Sport",
            "Defender Octa",
            "Range Rover SV",
            "Range Rover Sport SV",
            "Freelander",
            "Defender V8",
            "Range Rover Autobiography",
            "Range Rover HSE",
            "Discovery HSE",
            "Defender X"
        ]
    },
    {
        marca: "Volvo",
        modelos: [
            "XC40",
            "XC60",
            "XC90",
            "EX30",
            "EX40",
            "EX90",
            "S60",
            "S90",
            "V60",
            "V90",
            "C40 Recharge",
            "XC60 Recharge",
            "XC90 Recharge",
            "S60 Recharge",
            "S90 Recharge",
            "V60 Cross Country",
            "V90 Cross Country",
            "XC70"
        ]
    },
    {
        marca: "Tesla",
        modelos: [
            "Model S",
            "Model S Plaid",
            "Model 3",
            "Model 3 Performance",
            "Model Y",
            "Model Y Performance",
            "Model X",
            "Model X Plaid",
            "Cybertruck",
            "Roadster",
            "Model 3 Long Range",
            "Model Y Long Range",
            "Model S Long Range",
            "Model X Long Range",
            "Cybertruck Cyberbeast",
            "Model 3 Highland",
            "Model Y Juniper",
            "Roadster 2.0"
        ]
    },
    {
        marca: "Maserati",
        modelos: [
            "MC20",
            "MC20 Cielo",
            "GranTurismo",
            "GranCabrio",
            "Ghibli",
            "Quattroporte",
            "Levante",
            "Grecale",
            "Grecale Trofeo",
            "Levante Trofeo",
            "MC12",
            "GranSport",
            "GranTurismo Trofeo",
            "Ghibli Trofeo",
            "Quattroporte Trofeo",
            "Mistral",
            "Bora",
            "Merak"
        ]
    },
    {
        marca: "Bentley",
        modelos: [
            "Continental GT",
            "Continental GT Speed",
            "Continental GTC",
            "Flying Spur",
            "Flying Spur Speed",
            "Bentayga",
            "Bentayga Speed",
            "Bentayga EWB",
            "Mulsanne",
            "Arnage",
            "Azure",
            "Brooklands",
            "Bacalar",
            "Batur",
            "Continental Supersports",
            "Continental GT Mulliner",
            "Bentayga Mulliner",
            "Flying Spur Mulliner"
        ]
    },
    {
        marca: "Rolls-Royce",
        modelos: [
            "Phantom",
            "Phantom Extended",
            "Ghost",
            "Ghost Extended",
            "Cullinan",
            "Cullinan Black Badge",
            "Wraith",
            "Dawn",
            "Spectre",
            "Spectre Black Badge",
            "Silver Shadow",
            "Silver Spirit",
            "Silver Seraph",
            "Corniche",
            "Park Ward",
            "Phantom Coupe",
            "Phantom Drophead Coupe",
            "Ghost Black Badge"
        ]
    },
    {
        marca: "Jaguar",
        modelos: [
            "F-Type",
            "F-Type R",
            "F-Pace",
            "F-Pace SVR",
            "E-Pace",
            "I-Pace",
            "XE",
            "XF",
            "XJ",
            "XK",
            "XKR",
            "XFR",
            "XJR",
            "XJS",
            "Project 7",
            "Project 8",
            "E-Type",
            "XJ220"
        ]
    },
    {
        marca: "Lexus",
        modelos: [
            "LC 500",
            "LC 500 Convertible",
            "LFA",
            "RC F",
            "IS 500",
            "IS 350",
            "ES 350",
            "LS 500",
            "LS 500h",
            "RX 350",
            "RX 500h",
            "NX 350",
            "NX 450h+",
            "GX 550",
            "LX 600",
            "RZ 450e",
            "UX 250h",
            "GS F"
        ]
    }
];

/* ==========================================
   DESCRIÇÕES E IDENTIFICADORES
========================================== */

function criarSlug(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

function criarDescricao(marca, modelo) {
    return `O ${marca} ${modelo} representa a combinação de design, tecnologia e personalidade automotiva. Conheça este modelo na seleção da Veltrix Motors e descubra seus principais detalhes.`;
}

const carros = catalogo.flatMap((grupo, marcaIndex) => {
    return grupo.modelos.map((modelo, modeloIndex) => {
        const id = `veltrix-${marcaIndex}-${modeloIndex}-${criarSlug(grupo.marca)}-${criarSlug(modelo)}`;

        return {
            id,
            brand: grupo.marca,
            name: modelo,
            year: 2026,
            description: criarDescricao(grupo.marca, modelo),
            image: null,
            imageQuery: `${grupo.marca} ${modelo} automobile`
        };
    });
});

/* ==========================================
   CONSULTA DE IMAGENS
========================================== */

async function buscarImagemCarro(carro) {
    const imagens = await buscarGaleriaCarro(carro);

    return imagens[0] || null;
}

async function buscarGaleriaCarro(carro) {
    const parametros = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch: carro.imageQuery,
        gsrnamespace: "6",
        gsrlimit: "10",
        prop: "imageinfo",
        iiprop: "url",
        iiurlwidth: "1200",
        format: "json",
        origin: "*"
    });

    try {
        const resposta = await fetch(
            `https://commons.wikimedia.org/w/api.php?${parametros.toString()}`
        );

        if (!resposta.ok) {
            throw new Error("Falha na consulta de imagens.");
        }

        const dados = await resposta.json();

        const paginas = Object.values(
            dados.query?.pages || {}
        );

        const imagens = paginas
            .map(pagina => {
                const info = pagina.imageinfo?.[0];

                if (!info) return null;

                return info.thumburl || info.url;
            })
            .filter(Boolean);

        return [...new Set(imagens)].slice(0, 5);

    } catch (erro) {
        console.error(
            `Erro ao buscar imagens de ${carro.brand} ${carro.name}:`,
            erro
        );

        return [];
    }
}

/* ==========================================
   DISPONIBILIZAR DADOS PARA O SITE
========================================== */

window.catalogo = catalogo;
window.carros = carros;
window.buscarImagemCarro = buscarImagemCarro;
window.buscarGaleriaCarro = buscarGaleriaCarro;

console.log(
    `Veltrix Motors: ${carros.length} veículos carregados.`
);
