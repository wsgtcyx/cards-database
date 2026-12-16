import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Chinchou",
        fr: "Loupio",
        es: "Chinchou",
        it: "Chinchou",
        de: "Lampi",
        "pt-br": "Chinchou",
        "zh-tw": "燈籠魚",
        ja: "チョンチー",
        ko: "초라기"
    },
    illustrator: "Yuka Morii",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 70,
    types: [
        "Lightning"
    ],
    stage: "Basic",
    retreat: 1,
    weaknesses: [
        {
            type: "Fighting",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Gentle Slap",
                fr: "Gifle Douce",
                es: "Bofetada Gentil",
                it: "Schiaffetto",
                de: "Sanfter Hieb",
                "pt-br": "Tapinha",
                "zh-tw": "重摑",
                ja: "ひっぱたく",
                ko: "세게때리기"
            },
            cost: [
                "Colorless",
                "Colorless"
            ],
            damage: 30
        }
    ],
    abilities: [],
    description: {
        en: "It lives in ocean depths beyond the reach of sunlight. It flashes lights on its antennae to communicate with others of its kind.",
        fr: "Ce Pokémon vit dans les profondeurs marines que le soleil n’atteint pas. Il communique avec ses congénères à l’aide de ses antennes lumineuses.",
        es: "Vive en lo más profundo del océano, donde ya no alcanza la luz. Se comunica con los de su especie emitiendo luces con las antenas.",
        it: "Vive nelle profondità marine al riparo dalla luce del sole. Comunica con i propri simili emettendo luce dalle antenne.",
        de: "Es lebt in den Tiefen des Meeres, zu denen kein Licht durchdringt. Es kommuniziert mit anderen Lampi, indem es seine Antennen aufblitzen lässt.",
        "pt-br": "Vive nas profundezas do oceano que não são atingidas pela luz do sol. Luzes piscam em suas antenas para se comunicar com outros de seu tipo.",
        "zh-tw": "在光線無法觸及的海底生活。讓觸手發光來與夥伴們交流。",
        ja: "光の 届かない 海底に暮らす。 触手を 光らせ仲間と コミュニケーション。",
        ko: "빛이 닿지 않는 해저에 산다. 촉수를 빛내 동료들과 커뮤니케이션을 한다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/031",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/031",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/031",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/031",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/031",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/031",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/031",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/031",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/031"
    }
};

export default card;
