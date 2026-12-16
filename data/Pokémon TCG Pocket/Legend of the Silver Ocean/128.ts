import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Wailord ex",
        fr: "Wailord-ex",
        es: "Wailord ex",
        it: "Wailord-ex",
        de: "Wailord-ex",
        "pt-br": "Wailord ex",
        "zh-tw": "吼鯨王ex",
        ja: "ホエルオーex",
        ko: "고래왕 ex"
    },
    illustrator: "PLANETA CG Works",
    rarity: "Two Shiny",
    category: "Pokemon",
    hp: 250,
    types: [
        "Water"
    ],
    stage: "Stage1",
    retreat: 4,
    weaknesses: [
        {
            type: "Lightning",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Wailmer",
        fr: "Wailmer",
        es: "Wailmer",
        it: "Wailmer",
        de: "Wailmer",
        "pt-br": "Wailmer",
        "zh-tw": "吼吼鯨",
        ja: "ホエルコ",
        ko: "고래왕자"
    },
    suffix: "EX",
    attacks: [
        {
            name: {
                en: "Wondrous Waves",
                fr: "Éclaboussure Miracle",
                es: "Olas Milagrosas",
                it: "Onde Prodigiose",
                de: "Wunderwellen",
                "pt-br": "Ondas Encantadas",
                "zh-tw": "奇跡鯨濤",
                ja: "ミラクルザブーン",
                ko: "미라클첨벙"
            },
            cost: [
                "Water",
                "Water",
                "Water",
                "Water"
            ],
            damage: 100,
            effect: {
                en: "This Pokémon recovers from all Special Conditions.",
                fr: "Ce Pokémon guérit de tous les États Spéciaux.",
                es: "Este Pokémon se recupera de todas las Condiciones Especiales.",
                it: "Questo Pokémon guarisce da tutte le condizioni speciali.",
                de: "Dieses Pokémon erholt sich von allen Speziellen Zuständen.",
                "pt-br": "Este Pokémon se recupera de todas as Condições Especiais.",
                "zh-tw": "將這隻寶可夢的特殊狀態全部恢復。",
                ja: "このポケモンの特殊状態を、すべて回復。",
                ko: "이 포켓몬의 특수 상태를 모두 회복."
            }
        }
    ],
    abilities: [],
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/128",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/128",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/128",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/128",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/128",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/128",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/128",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/128",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/128"
    }
};

export default card;
