import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Liepard",
        fr: "Léopardus",
        es: "Liepard",
        it: "Liepard",
        de: "Kleoparda",
        "pt-br": "Liepard",
        "zh-tw": "酷豹",
        ja: "レパルダス",
        ko: "레파르다스"
    },
    illustrator: "Yoriyuki Ikegami",
    rarity: "One Star",
    category: "Pokemon",
    hp: 90,
    types: [
        "Darkness"
    ],
    stage: "Stage1",
    retreat: 1,
    weaknesses: [
        {
            type: "Grass",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Purrloin",
        fr: "Chacripan",
        es: "Purrloin",
        it: "Purrloin",
        de: "Felilou",
        "pt-br": "Purrloin",
        "zh-tw": "扒手貓",
        ja: "チョロネコ",
        ko: "쌔비냥"
    },
    attacks: [
        {
            name: {
                en: "Spike Draw",
                fr: "Pique-Pioche",
                es: "Robo Pico",
                it: "Battipesca",
                de: "Stachelzug",
                "pt-br": "Comprada Espinhosa",
                "zh-tw": "扣殺抽出",
                ja: "スパイクドロー",
                ko: "스파이크드로"
            },
            cost: [
                "Darkness"
            ],
            damage: 30,
            effect: {
                en: "Draw a card.",
                fr: "Piochez une carte.",
                es: "Roba 1 carta.",
                it: "Pesca una carta.",
                de: "Ziehe 1 Karte.",
                "pt-br": "Compre 1 carta.",
                "zh-tw": "從自己的牌庫抽出1張卡。",
                ja: "自分の山札を1枚引く。",
                ko: "자신의 덱을 1장 뽑는다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "Don't be fooled by its gorgeous fur and elegant figure. This is a moody and vicious Pokémon.",
        fr: "On se laisse facilement éblouir par son pelage magnifique et son allure élégante, mais gare à son caractère imprévisible et agressif.",
        es: "Bajo su hermoso pelaje y cautivador estilo, que puede llevar fácilmente a engaño, se oculta un carácter imprevisible y agresivo.",
        it: "Pokémon dalla magnifica pelliccia e dalle linee aggraziate, dietro cui si nasconde un carattere volubile e feroce.",
        de: "Man wird schnell von seinem schönen Fell und seiner Anmut verleitet, aber es ist ein sehr launisches und gewalttätiges Pokémon.",
        "pt-br": "Não se deixe enganar pela sua pelugem fantástica e figura elegante. Este Pokémon é instável e perverso.",
        "zh-tw": "雖然人們容易被牠美麗的毛皮和姿態所迷惑，但牠其實是一種善變而凶暴的寶可夢。",
        ja: "美しい 毛並みと スタイルに 惑わされがちだが 気まぐれで 狂暴な ポケモンなのだ。",
        ko: "아름다운 털과 스타일에 쉽게 매료되지만 변덕스럽고 흉포한 포켓몬이다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/096",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/096",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/096",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/096",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/096",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/096",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/096",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/096",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/096"
    }
};

export default card;
