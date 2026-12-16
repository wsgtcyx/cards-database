import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Piplup ex",
        fr: "Tiplouf-ex",
        es: "Piplup ex",
        it: "Piplup-ex",
        de: "Plinfa-ex",
        "pt-br": "Piplup ex",
        "zh-tw": "波加曼ex",
        ja: "ポッチャマex",
        ko: "팽도리 ex"
    },
    illustrator: "PLANETA CG Works",
    rarity: "Four Diamond",
    category: "Pokemon",
    hp: 120,
    types: [
        "Water"
    ],
    stage: "Basic",
    retreat: 1,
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
                en: "Bratty Bubble",
                fr: "Bulle Friponne",
                es: "Burbuja Revoltosa",
                it: "Bolla Birichina",
                de: "Neckischer Blubber",
                "pt-br": "Bolha Sapeca",
                "zh-tw": "淘氣泡沫",
                ja: "わんぱくバブル",
                ko: "장난꾸러기 버블"
            },
            cost: [
                "Water"
            ],
            damage: 40,
            effect: {
                en: "Take a {W} Energy from your Energy Zone and attach it to 1 of your Benched Pokémon.",
                fr: "Prenez une Énergie {W} de votre zone Énergie et attachez-la à un de vos Pokémon de Banc.",
                es: "Une 1 Energía {W} de tu área de Energía a 1 de tus Pokémon en Banca.",
                it: "Prendi un'Energia {W} dalla tua Zona Energia e assegnala a uno dei tuoi Pokémon in panchina.",
                de: "Lege 1 {W}-Energie aus deinem Energiebereich an 1 Pokémon auf deiner Bank an.",
                "pt-br": "Pegue uma Energia {W} da sua Zona de Energia e ligue-a 1 dos seus Pokémon no Banco.",
                "zh-tw": "從自己的能量區抽出1個{W}能量，附於備戰寶可夢身上。",
                ja: "自分のエネルギーゾーンから{W}エネルギーを1個出し、ベンチポケモンにつける。",
                ko: "자신의 에너지존에서 {W}에너지를 1개 내보내 벤치 포켓몬에게 붙인다."
            }
        }
    ],
    abilities: [],
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/025",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/025",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/025",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/025",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/025",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/025",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/025",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/025",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/025"
    }
};

export default card;
