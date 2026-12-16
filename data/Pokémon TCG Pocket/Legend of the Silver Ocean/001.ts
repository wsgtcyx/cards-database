import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Oddish",
        fr: "Mystherbe",
        es: "Oddish",
        it: "Oddish",
        de: "Myrapla",
        "pt-br": "Oddish",
        "zh-tw": "走路草",
        ja: "ナゾノクサ",
        ko: "뚜벅쵸"
    },
    illustrator: "Midori Harada",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 60,
    types: [
        "Grass"
    ],
    stage: "Basic",
    retreat: 1,
    weaknesses: [
        {
            type: "Fire",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Stampede",
                fr: "Ruée",
                es: "Estampida",
                it: "Fuggi Fuggi",
                de: "Zertrampeln",
                "pt-br": "Estouro",
                "zh-tw": "踩",
                ja: "ふむ",
                ko: "밟기"
            },
            cost: [
                "Grass"
            ],
            damage: 20
        }
    ],
    abilities: [],
    description: {
        en: "Its scientific name is Oddium wanderus. It is said to cover distances as far as 1,000 feet when night falls, walking on its two roots.",
        fr: "Son nom scientifique est « Têtkim Archus ». On dit que lorsqu’il fait nuit, il peut marcher sur plus de 300 mètres à l’aide de ses deux racines.",
        es: "Su nombre científico es Oddium viandantis. Se dice que, cuando cae la noche, puede llegar a desplazarse hasta 300 m con sus dos raíces.",
        it: "Nome scientifico: \"Oddium Viandantis\". Percorre fino a 300 m in una notte sulle due radici.",
        de: "Es ist auch als „Oddium Wanderus“ bekannt. Nachts kann es knapp 300 m auf seinen zwei Wurzeln zurücklegen.",
        "pt-br": "O seu nome científico é “Oddium wanderus”. Dizem que, durante a noite, caminha quase 300 m sobre as suas duas raízes.",
        "zh-tw": "別名謎行草。據說每到夜裡，牠會用２條根走上長達３００公尺的距離。",
        ja: "別名 アルキメンデス。夜になると ２本の 根っこで３００メートルも 歩くという。",
        ko: "별명은 걸어 다니는 독초. 밤이 되면 2개의 뿌리로 300m나 걷는다고 한다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/001",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/001",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/001",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/001",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/001",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/001",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/001",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/001",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/001"
    }
};

export default card;
