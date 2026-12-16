import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Mega Eelektross ex",
        fr: "Méga-Ohmassacre-ex",
        es: "Mega-Eelektross ex",
        it: "Mega Eelektross-ex",
        de: "Mega-Zapplarang-ex",
        "pt-br": "Mega Eelektross ex",
        "zh-tw": "超級麻麻鰻魚王ex",
        ja: "メガシビルドンex",
        ko: "메가저리더프 ex"
    },
    illustrator: "PLANETA Mamiya",
    rarity: "Four Diamond",
    category: "Pokemon",
    hp: 220,
    types: [
        "Lightning"
    ],
    stage: "Stage2",
    retreat: 3,
    weaknesses: [
        {
            type: "Fighting",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Eelektrik",
        fr: "Lampéroie",
        es: "Eelektrik",
        it: "Eelektrik",
        de: "Zapplalek",
        "pt-br": "Eelektrik",
        "zh-tw": "麻麻鰻",
        ja: "シビビール",
        ko: "저리릴"
    },
    suffix: "EX",
    attacks: [
        {
            name: {
                en: "Thunderstrike Cannon",
                fr: "Canon Foudroyant",
                es: "Cañón Rayo",
                it: "Cannone Fulminante",
                de: "Donnerkanone",
                "pt-br": "Canhão Trovejante",
                "zh-tw": "雷電加農炮",
                ja: "ライデンキャノン",
                ko: "뇌전캐논"
            },
            cost: [
                "Lightning",
                "Lightning",
                "Lightning"
            ],
            damage: "120+",
            effect: {
                en: "If this Pokémon has at least 2 extra {L} Energy attached, this attack does 80 more damage.",
                fr: "Si ce Pokémon a au moins 2 Énergies {L} de plus, cette attaque inflige 80 dégâts supplémentaires.",
                es: "Si este Pokémon tiene por lo menos 2 Energías {L} adicionales unidas a él, este ataque hace 80 puntos de daño más.",
                it: "Se questo Pokémon ha almeno 2 Energie {L} extra assegnate, questo attacco infligge 80 danni in più.",
                de: "Wenn an dieses Pokémon mindestens 2 extra {L}-Energien angelegt sind, fügt diese Attacke 80 Schadenspunkte mehr zu.",
                "pt-br": "Se este Pokémon tiver pelo menos 2 Energias {L} extras ligadas a ele, este ataque causará 80 pontos de dano a mais.",
                "zh-tw": "若額外附有2個{L}能量，則增加80點傷害。",
                ja: "追加で{L}エネルギーが2個ついているなら、80ダメージ追加。",
                ko: "{L}에너지 2개가 추가로 붙어 있다면 80데미지를 추가한다."
            }
        }
    ],
    abilities: [],
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/036",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/036",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/036",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/036",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/036",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/036",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/036",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/036",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/036"
    }
};

export default card;
