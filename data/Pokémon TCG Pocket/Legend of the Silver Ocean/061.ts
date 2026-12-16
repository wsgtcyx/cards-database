import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Sharpedo",
        fr: "Sharpedo",
        es: "Sharpedo",
        it: "Sharpedo",
        de: "Tohaido",
        "pt-br": "Sharpedo",
        "zh-tw": "巨牙鯊",
        ja: "サメハダー",
        ko: "샤크니아"
    },
    illustrator: "Tonji Matsuno",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 100,
    types: [
        "Darkness"
    ],
    stage: "Stage1",
    retreat: 1,
    weaknesses: [
        {
            type: "Grass",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Carvanha",
        fr: "Carvanha",
        es: "Carvanha",
        it: "Carvanha",
        de: "Kanivanha",
        "pt-br": "Carvanha",
        "zh-tw": "利牙魚",
        ja: "キバニア",
        ko: "샤프니아"
    },
    attacks: [
        {
            name: {
                en: "Crunch",
                fr: "Mâchouille",
                es: "Triturar",
                it: "Sgranocchio",
                de: "Knirscher",
                "pt-br": "Mastigada",
                "zh-tw": "咬碎",
                ja: "かみくだく",
                ko: "깨물어부수기"
            },
            cost: [
                "Darkness",
                "Darkness",
                "Darkness"
            ],
            damage: 70,
            effect: {
                en: "Discard a random Energy from your opponent's Active Pokémon.",
                fr: "Défaussez au hasard une Énergie du Pokémon Actif de votre adversaire.",
                es: "Descarta 1 Energía aleatoria del Pokémon Activo de tu rival.",
                it: "Rimuovi un'Energia a caso dal Pokémon attivo del tuo avversario.",
                de: "Lege 1 zufällige Energie vom Aktiven Pokémon deines Gegners ab.",
                "pt-br": "Descarte 1 Energia aleatória do Pokémon Ativo do seu oponente.",
                "zh-tw": "將對手的戰鬥寶可夢身上的隨機1個能量丟棄。",
                ja: "相手のバトルポケモンからエネルギーをランダムに1個トラッシュ。",
                ko: "상대의 배틀 포켓몬에서 에너지를 랜덤으로 1개 트래쉬한다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "As soon as it catches the scent of prey, Sharpedo will jet seawater from its backside, hurtling toward the target to attack at 75 mph.",
        fr: "Dès qu’il détecte l’odeur d’une proie, il fonce sur elle à une vitesse de 120 km/h en propulsant de l’eau de mer par son postérieur.",
        es: "En cuanto detecta el olor de una presa, expele agua marina para propulsarse hacia delante y atacar a una velocidad de 120 km/h.",
        it: "Se fiuta l’odore di una preda, la assale alla velocità di 120 km/h, che raggiunge espellendo acqua marina dalla parte posteriore del corpo.",
        de: "Wittert es Beute, schießt es Wasser aus seinem Hinterteil und jagt ihr mit einer Geschwindigkeit von 120 km/h hinterher.",
        "pt-br": "Assim que sente o cheiro de sua presa, Sharpedo lança jatos de água salgada pelas suas costas, disparando em direção ao seu alvo a uma velocidade de 120 km/h.",
        "zh-tw": "當牠嗅到獵物的氣味，就會從臀部噴射出海水，發動時速１２０公里的襲擊。",
        ja: "獲物の 匂いを 嗅ぎとると お尻から 海水を 噴射して 時速１２０キロで 襲撃する。",
        ko: "먹이의 냄새를 맡으면 엉덩이로 바닷물을 내뿜어서 시속 120km의 속도로 습격한다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/061",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/061",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/061",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/061",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/061",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/061",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/061",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/061",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/061"
    }
};

export default card;
