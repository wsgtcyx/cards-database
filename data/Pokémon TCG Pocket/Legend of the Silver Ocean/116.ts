import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Lugia ex",
        fr: "Lugia-ex",
        es: "Lugia ex",
        it: "Lugia-ex",
        de: "Lugia-ex",
        "pt-br": "Lugia ex",
        "zh-tw": "洛奇亞ex",
        ja: "ルギアex",
        ko: "루기아 ex"
    },
    illustrator: "REND",
    rarity: "Three Star",
    category: "Pokemon",
    boosters: [],
    hp: 150,
    types: [
        "Colorless"
    ],
    stage: "Basic",
    retreat: 2,
    weaknesses: [
        {
            type: "Lightning",
            value: "+20"
        }
    ],
    suffix: "EX",
    attacks: [
        {
            name: {
                en: "Cutting Wind",
                fr: "Vent Glacial",
                es: "Viento Helado",
                it: "Vento Tagliente",
                de: "Schneidender Wind",
                "pt-br": "Vento Dilacerante",
                "zh-tw": "利刃之風",
                ja: "カッターウインド",
                ko: "커터윈드"
            },
            cost: [
                "Colorless",
                "Colorless",
                "Colorless"
            ],
            damage: 50
        },
        {
            name: {
                en: "Sea Guardian's Storm",
                fr: "Tempête du Gardien des Mers",
                es: "Tormenta del Guardián",
                it: "Furia del Guardiano dei Mari",
                de: "Sturm des Meereswächters",
                "pt-br": "Tempestade Oceânica",
                "zh-tw": "海神風暴",
                ja: "わだつみのあらし",
                ko: "바다의폭풍"
            },
            cost: [
                "Colorless",
                "Colorless",
                "Colorless",
                "Colorless"
            ],
            damage: 200,
            effect: {
                en: "Discard all Energy from this Pokémon.",
                fr: "Défaussez toutes les Énergies de ce Pokémon.",
                es: "Descarta todas las Energías de este Pokémon.",
                it: "Rimuovi tutte le Energie assegnate a questo Pokémon.",
                de: "Lege alle Energien von diesem Pokémon ab.",
                "pt-br": "Descarte todas as Energias deste Pokémon.",
                "zh-tw": "將這隻寶可夢身上的能量全部丟棄。",
                ja: "このポケモンからエネルギーをすべてトラッシュ。",
                ko: "이 포켓몬에서 에너지를 모두 트래쉬한다."
            }
        }
    ],
    abilities: [],
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/116",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/116",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/116",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/116",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/116",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/116",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/116",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/116",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/116"
    }
};

export default card;
