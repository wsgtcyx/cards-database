import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Mega Starmie ex",
        fr: "Méga-Staross-ex",
        es: "Mega-Starmie ex",
        it: "Mega Starmie-ex",
        de: "Mega-Starmie-ex",
        "pt-br": "Mega Starmie ex",
        "zh-tw": "超級寶石海星ex",
        ja: "メガスターミーex",
        ko: "메가아쿠스타 ex"
    },
    illustrator: "5ban Graphics",
    rarity: "Four Diamond",
    category: "Pokemon",
    hp: 190,
    types: [
        "Water"
    ],
    stage: "Stage1",
    retreat: 1,
    weaknesses: [
        {
            type: "Lightning",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Staryu",
        fr: "Stari",
        es: "Staryu",
        it: "Staryu",
        de: "Sterndu",
        "pt-br": "Staryu",
        "zh-tw": "海星星",
        ja: "ヒトデマン",
        ko: "별가사리"
    },
    suffix: "EX",
    attacks: [
        {
            name: {
                en: "Galaxy Knuckle",
                fr: "Poing Galaxie",
                es: "Nudillo Galáctico",
                it: "Pugno Galattico",
                de: "Galaxienhieb",
                "pt-br": "Punho Galáctico",
                "zh-tw": "銀河拳擊",
                ja: "ギャラクシーナックル",
                ko: "갤럭시너클"
            },
            cost: [
                "Water",
                "Water",
                "Water"
            ],
            damage: 150,
            effect: {
                en: "This Pokémon also does 20 damage to itself.",
                fr: "Ce Pokémon s'inflige aussi 20 dégâts.",
                es: "Este Pokémon también se hace 20 puntos de daño a sí mismo.",
                it: "Questo Pokémon infligge anche 20 danni a se stesso.",
                de: "Dieses Pokémon fügt auch sich selbst 20 Schadenspunkte zu.",
                "pt-br": "Este Pokémon também causa 20 pontos de dano a si mesmo.",
                "zh-tw": "這隻寶可夢也受到20點傷害。",
                ja: "このポケモンにも20ダメージ。",
                ko: "이 포켓몬에게도 20데미지를 준다."
            }
        }
    ],
    abilities: [],
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/021",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/021",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/021",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/021",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/021",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/021",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/021",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/021",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/021"
    }
};

export default card;
