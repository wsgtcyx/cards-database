import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Bellossom",
        fr: "Joliflor",
        es: "Bellossom",
        it: "Bellossom",
        de: "Blubella",
        "pt-br": "Bellossom",
        "zh-tw": "美麗花",
        ja: "キレイハナ",
        ko: "아르코"
    },
    illustrator: "Kouki Saitou",
    rarity: "Three Diamond",
    category: "Pokemon",
    hp: 130,
    types: [
        "Grass"
    ],
    stage: "Stage2",
    retreat: 1,
    weaknesses: [
        {
            type: "Fire",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Gloom",
        fr: "Ortide",
        es: "Gloom",
        it: "Gloom",
        de: "Duflor",
        "pt-br": "Gloom",
        "zh-tw": "臭臭花",
        ja: "クサイハナ",
        ko: "냄새꼬"
    },
    attacks: [
        {
            name: {
                en: "Petal Blizzard",
                fr: "Tempête Florale",
                es: "Tormenta Floral",
                it: "Fiortempesta",
                de: "Blütenwirbel",
                "pt-br": "Nevasca de Pétalas",
                "zh-tw": "落英繽紛",
                ja: "はなふぶき",
                ko: "꽃보라"
            },
            cost: [
                "Grass",
                "Grass"
            ],
            effect: {
                en: "This attack does 40 damage to each of your opponent's Pokémon.",
                fr: "Cette attaque inflige 40 dégâts à chacun des Pokémon de votre adversaire.",
                es: "Este ataque hace 40 puntos de daño a cada uno de los Pokémon de tu rival.",
                it: "Questo attacco infligge 40 danni a ciascuno dei Pokémon del tuo avversario.",
                de: "Diese Attacke fügt jedem Pokémon deines Gegners 40 Schadenspunkte zu.",
                "pt-br": "Este ataque causa 40 pontos de dano a cada um dos Pokémon do seu oponente.",
                "zh-tw": "對手的所有寶可夢受到40點傷害。",
                ja: "相手のポケモン全員に40ダメージ。",
                ko: "상대의 포켓몬 전원에게 40데미지를 준다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "Due to the effects of the Sun Stone, it is now active during the daytime. It likes to dance in pools of sunlight.",
        fr: "Influencé par la Pierre Soleil, il est devenu diurne. Il aime particulièrement danser à la lumière du jour.",
        es: "Se ha vuelto diurno gracias a la influencia de la Piedra Solar. Le gusta bailar en lugares bañados por el sol.",
        it: "È diventato diurno per effetto della Pietrasolare. Ama danzare sotto i raggi del sole.",
        de: "Durch den Einfluss des Sonnensteins ist es nun tagaktiv. Es tanzt gern in der Sonne.",
        "pt-br": "Devido aos efeitos da Pedra Solar, agora está ativo durante o dia. Gosta de dançar sob os raios do sol.",
        "zh-tw": "在日之石的影響下，變成了會在白天活動。喜歡在暖暖的陽光下跳舞。",
        ja: "たいようのいしの 影響で昼に 活動するように なった。陽だまりのなかで 踊るのが 好き。",
        ko: "태양의돌의 영향으로 낮에 활동하게 되었다. 양지에서 춤추는 것을 좋아한다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/003",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/003",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/003",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/003",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/003",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/003",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/003",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/003",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/003"
    }
};

export default card;
