import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Wailord",
        fr: "Wailord",
        es: "Wailord",
        it: "Wailord",
        de: "Wailord",
        "pt-br": "Wailord",
        "zh-tw": "吼鯨王",
        ja: "ホエルオー",
        ko: "고래왕"
    },
    illustrator: "OOYAMA",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 200,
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
    attacks: [
        {
            name: {
                en: "Heavy Impact",
                fr: "Gros Impact",
                es: "Impacto Pesado",
                it: "Impatto Pesante",
                de: "Schwerer Einschlag",
                "pt-br": "Impacto Pesado",
                "zh-tw": "重磅衝擊",
                ja: "ヘビーインパクト",
                ko: "헤비임팩트"
            },
            cost: [
                "Water",
                "Water",
                "Colorless",
                "Colorless"
            ],
            damage: 100
        }
    ],
    abilities: [],
    description: {
        en: "It can sometimes knock out opponents with the shock created by breaching and crashing its big body onto the water.",
        fr: "L’énorme fracas causé par ses sauts par-dessus les vagues peut faire perdre connaissance à ses adversaires.",
        es: "Puede dejar fuera de combate a sus oponentes con el impacto de su enorme cuerpo al caer en el agua tras uno de sus saltos.",
        it: "Con l’impatto creato dal suo enorme corpo quando salta sulle onde è perfino in grado di far perdere i sensi all’avversario.",
        de: "Springt es mit seinem gewaltigen Körper von einer Welle ab, kann es Gegner allein mit der Wucht des Aufpralls besiegen.",
        "pt-br": "Às vezes, nocauteia os oponentes com o choque criado pelo seu corpo gigantesco colidindo com a água.",
        "zh-tw": "有時會讓大大的身體在波浪上跳躍，藉此製造出衝擊讓對手昏迷。",
        ja: "大きな 体を 波の上で ジャンプさせ 衝撃を 生みだし 相手を 気絶 させることがある。",
        ko: "커다란 몸으로 파도 위에서 점프해서 그 충격으로 상대를 기절시킬 때가 있다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/024",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/024",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/024",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/024",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/024",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/024",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/024",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/024",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/024"
    }
};

export default card;
