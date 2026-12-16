import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Kingdra",
        fr: "Hyporoi",
        es: "Kingdra",
        it: "Kingdra",
        de: "Seedraking",
        "pt-br": "Kingdra",
        "zh-tw": "刺龍王",
        ja: "キングドラ",
        ko: "킹드라"
    },
    illustrator: "Kazumasa Yasukuni",
    rarity: "Three Diamond",
    category: "Pokemon",
    hp: 150,
    types: [
        "Water"
    ],
    stage: "Stage2",
    retreat: 1,
    weaknesses: [
        {
            type: "Lightning",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Seadra",
        fr: "Hypocéan",
        es: "Seadra",
        it: "Seadra",
        de: "Seemon",
        "pt-br": "Seadra",
        "zh-tw": "海刺龍",
        ja: "シードラ",
        ko: "시드라"
    },
    attacks: [
        {
            name: {
                en: "Aqua Burst",
                fr: "Éclat Aquatique",
                es: "Estallido Acuático",
                it: "Idroscoppio",
                de: "Aquasalve",
                "pt-br": "Explosão Aquática",
                "zh-tw": "水暴流",
                ja: "アクアバースト",
                ko: "아쿠아버스트"
            },
            cost: [
                "Water"
            ],
            damage: "30x",
            effect: {
                en: "This attack does 30 damage for each {W} Energy attached to this Pokémon.",
                fr: "Cette attaque inflige 30 dégâts pour chaque Énergie {W} attachée à ce Pokémon.",
                es: "Este ataque hace 30 puntos de daño por cada Energía {W} unida a este Pokémon.",
                it: "Questo attacco infligge 30 danni per ogni Energia {W} assegnata a questo Pokémon.",
                de: "Diese Attacke fügt für jede an dieses Pokémon angelegte {W}-Energie 30 Schadenspunkte zu.",
                "pt-br": "Este ataque causa 30 pontos de dano para cada Energia {W} ligada a este Pokémon.",
                "zh-tw": "造成這隻寶可夢身上的{W}能量的數量×30點傷害。",
                ja: "このポケモンの{W}エネルギーの数×30ダメージ。",
                ko: "이 포켓몬의 {W}에너지의 개수 × 30데미지를 준다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "It sleeps deep on the ocean floor to build its energy. It is said to cause tornadoes as it wakes.",
        fr: "On raconte qu’il dort au plus profond de l’océan pour accumuler de l’énergie, et qu’à son réveil, il déclenche une tornade.",
        es: "Se dice que duerme en el fondo del océano para recargar energía y que crea remolinos cuando despierta.",
        it: "Si dice che dorma sul fondo dell’oceano per ricaricarsi di energia e che svegliandosi provochi uragani.",
        de: "Es soll tief unten am Meeresboden schlafen, um Kraft zu sammeln. Man sagt, wenn es aufwacht, löse es einen Tornado aus.",
        "pt-br": "Descansa profundamente no leito do oceano para acumular energia. Segundo dizem, causa tornados ao acordar.",
        "zh-tw": "似乎會在深海的海底沉睡，藉此積蓄自身的力量。據說，當牠醒來就會刮起龍捲風。",
        ja: "力を 蓄えるため 深い海底で 眠っているらしい。目覚めると 竜巻に なるという。",
        ko: "힘을 비축하기 위해 깊은 해저에서 잠들어 있는 듯하다. 눈을 뜨면 회오리를 일으킨다고 전해진다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/019",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/019",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/019",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/019",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/019",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/019",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/019",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/019",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/019"
    }
};

export default card;
