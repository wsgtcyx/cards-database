import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Volcarona",
        fr: "Pyrax",
        es: "Volcarona",
        it: "Volcarona",
        de: "Ramoth",
        "pt-br": "Volcarona",
        "zh-tw": "火神蛾",
        ja: "ウルガモス",
        ko: "불카모스"
    },
    illustrator: "nagimiso",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 120,
    types: [
        "Fire"
    ],
    stage: "Stage1",
    retreat: 2,
    weaknesses: [
        {
            type: "Water",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Larvesta",
        fr: "Pyronille",
        es: "Larvesta",
        it: "Larvesta",
        de: "Ignivor",
        "pt-br": "Larvesta",
        "zh-tw": "燃燒蟲",
        ja: "メラルバ",
        ko: "활화르바"
    },
    attacks: [
        {
            name: {
                en: "Heat Wave",
                fr: "Canicule",
                es: "Onda Ígnea",
                it: "Ondacalda",
                de: "Hitzewelle",
                "pt-br": "Onda de Calor",
                "zh-tw": "熱風",
                ja: "ねっぷう",
                ko: "열풍"
            },
            cost: [
                "Colorless",
                "Colorless"
            ],
            damage: 30,
            effect: {
                en: "Your opponent's Active Pokémon is now Burned.",
                fr: "Le Pokémon Actif de votre adversaire est maintenant Brûlé.",
                es: "El Pokémon Activo de tu rival pasa a estar Quemado.",
                it: "Il Pokémon attivo del tuo avversario viene bruciato.",
                de: "Das Aktive Pokémon deines Gegners ist jetzt verbrannt.",
                "pt-br": "O Pokémon Ativo do seu oponente agora está Queimado.",
                "zh-tw": "將對手的戰鬥寶可夢灼傷。",
                ja: "相手のバトルポケモンをやけどにする。",
                ko: "상대의 배틀 포켓몬을 화상으로 만든다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "Its burning body causes it to be unpopular in hot parts of the world, but in cold ones, Volcarona is revered as an embodiment of the sun.",
        fr: "Son corps brûlant le rend impopulaire dans les régions chaudes. Toutefois, on le vénère comme l’incarnation du soleil dans les régions froides.",
        es: "El calor que irradia le granjea pocas simpatías en tierras cálidas. Por el contrario, en las regiones más frías lo veneran como encarnación del sol.",
        it: "Chi vive in regioni calde odia il suo corpo infuocato, ma nelle terre più fredde viene venerato come l’incarnazione stessa del sole.",
        de: "In heißen Gebieten ist sein brennender Körper unbeliebt, aber in kalten Gegenden wird es als Verkörperung der Sonne verehrt.",
        "pt-br": "Seu corpo em chamas faz com que seja impopular em partes quentes do mundo. Mas, em lugares frios, Volcarona é reverenciado como uma personificação do sol.",
        "zh-tw": "燃燒的身體在炎熱之地備受嫌棄，但在寒冷之地卻被信奉為太陽的化身。",
        ja: "暑い 土地では 燃える 体は嫌がられるが 寒い 土地では太陽の化身 と 崇められる。",
        ko: "더운 곳에서는 타오르는 몸 때문에 미움을 받지만, 추운 곳에서는 태양의 화신이라며 받들어진다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/011",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/011",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/011",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/011",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/011",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/011",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/011",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/011",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/011"
    }
};

export default card;
