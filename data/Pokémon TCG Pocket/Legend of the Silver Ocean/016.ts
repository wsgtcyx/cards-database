import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Centiskorch",
        fr: "Scolocendre",
        es: "Centiskorch",
        it: "Centiskorch",
        de: "Infernopod",
        "pt-br": "Centiskorch",
        "zh-tw": "焚焰蚣",
        ja: "マルヤクデ",
        ko: "다태우지네"
    },
    illustrator: "Shin Nagasawa",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 120,
    types: [
        "Fire"
    ],
    stage: "Stage1",
    retreat: 3,
    weaknesses: [
        {
            type: "Water",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Sizzlipede",
        fr: "Grillepattes",
        es: "Sizzlipede",
        it: "Sizzlipede",
        de: "Thermopod",
        "pt-br": "Sizzlipede",
        "zh-tw": "燒火蚣",
        ja: "ヤクデ",
        ko: "태우지네"
    },
    attacks: [
        {
            name: {
                en: "Heat Crawler",
                fr: "Mille-Pattes Brûlant",
                es: "Serpenteo Candente",
                it: "Arrampicalore",
                de: "Hitzekrabbler",
                "pt-br": "Calor Rastejante",
                "zh-tw": "高溫爬蟲",
                ja: "ヒートクローラー",
                ko: "히트크롤러"
            },
            cost: [
                "Fire",
                "Fire",
                "Fire",
                "Colorless"
            ],
            damage: 120
        }
    ],
    abilities: [],
    description: {
        en: "When it heats up, its body temperature reaches about 1,500 degrees Fahrenheit. It lashes its body like a whip and launches itself at enemies.",
        fr: "Quand il génère de la chaleur, sa température est d’environ 800 °C. Il se sert de son corps comme d’un fouet pour sauter sur ses ennemis.",
        es: "Cuando genera calor, su temperatura corporal alcanza aproximadamente los 800 °C. Usa el cuerpo a modo de látigo para lanzarse al ataque.",
        it: "Quando genera calore, la temperatura del suo corpo raggiunge gli 800 ºC. Si lancia all’attacco usando il corpo come una frusta.",
        de: "Wenn es Hitze erzeugt, beträgt seine Temperatur etwa 800 ºC. Es bewegt seinen Körper wie eine Peitsche, um dann den Gegner anzuspringen.",
        "pt-br": "Ao se aquecer, seu corpo atinge temperaturas de cerca de 800 °C. Usa seu corpo como um chicote, lançando-se contra seus inimigos.",
        "zh-tw": "發熱時的體溫大約有８００度。會像鞭子那樣彎曲身體，朝著敵人彈跳過去。",
        ja: "発熱時の 体温は およそ ８００度。 体を 鞭のように しならせて 跳びかかってくるぞ。",
        ko: "발열 시의 체온은 약 800도. 몸을 채찍처럼 휘면서 덤벼든다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/016",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/016",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/016",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/016",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/016",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/016",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/016",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/016",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/016"
    }
};

export default card;
