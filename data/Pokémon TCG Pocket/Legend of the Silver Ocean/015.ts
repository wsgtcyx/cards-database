import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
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
    illustrator: "Yuka Morii",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 70,
    types: [
        "Fire"
    ],
    stage: "Basic",
    retreat: 2,
    weaknesses: [
        {
            type: "Water",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Flare",
                fr: "Flamboiement",
                es: "Llama",
                it: "Fiammata",
                de: "Flackern",
                "pt-br": "Chama",
                "zh-tw": "火焰",
                ja: "ほのお",
                ko: "불꽃"
            },
            cost: [
                "Fire",
                "Colorless"
            ],
            damage: 40
        }
    ],
    abilities: [],
    description: {
        en: "It stores flammable gas in its body and uses it to generate heat. The yellow sections on its belly get particularly hot.",
        fr: "Il produit de la chaleur grâce au gaz inflammable qu’il emmagasine dans son corps. La partie jaune de son abdomen est particulièrement brûlante.",
        es: "Genera calor consumiendo el gas inflamable que almacena en su cuerpo. Los círculos amarillos del abdomen están particularmente calientes.",
        it: "Genera calore grazie ai gas combustibili accumulati nel suo corpo. Le parti gialle del suo addome sono particolarmente calde.",
        de: "Mit dem entzündlichen Gas in seinem Körper erzeugt es Hitze. Die gelben Stellen an seinem Bauch werden besonders heiß.",
        "pt-br": "Seu corpo armazena gás inflamável, que usa para gerar calor. As marcas amarelas na sua barriga ficam especialmente quentes.",
        "zh-tw": "靠儲存在體內的可燃氣體來發熱。熱度最高的是腹部的黃色部分。",
        ja: "体に 溜めた 可燃ガスで 発熱。 とくに お腹の 黄色い 部分が 熱いのだ。",
        ko: "몸속에 모아둔 가연성 가스로 열을 낸다. 특히 배 쪽의 노란 부분이 뜨겁다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/015",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/015",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/015",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/015",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/015",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/015",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/015",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/015",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/015"
    }
};

export default card;
