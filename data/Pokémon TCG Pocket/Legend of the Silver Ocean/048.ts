import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Sinistea",
        fr: "Théffroi",
        es: "Sinistea",
        it: "Sinistea",
        de: "Fatalitee",
        "pt-br": "Sinistea",
        "zh-tw": "來悲茶",
        ja: "ヤバチャ",
        ko: "데인차"
    },
    illustrator: "Kouki Saitou",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 30,
    types: [
        "Psychic"
    ],
    stage: "Basic",
    retreat: 1,
    weaknesses: [
        {
            type: "Darkness",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Dual Draw",
                fr: "Pioche Mutuelle",
                es: "Doble Robo",
                it: "Doppiapesca",
                de: "Doppelzug",
                "pt-br": "Retirada Dupla",
                "zh-tw": "雙雙抽出",
                ja: "どっちもドロー",
                ko: "듀얼드로"
            },
            cost: [
                "Colorless"
            ],
            effect: {
                en: "Each player draws a card.",
                fr: "Chaque joueur pioche une carte.",
                es: "Cada jugador roba 1 carta.",
                it: "Ciascun giocatore pesca una carta.",
                de: "Jeder Spieler zieht 1 Karte.",
                "pt-br": "Cada jogador compra 1 carta.",
                "zh-tw": "雙方玩家各從牌庫抽出1張卡。",
                ja: "おたがいのプレイヤーは、それぞれ山札を1枚引く。",
                ko: "서로의 플레이어는 각각 덱을 1장 뽑는다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "The soul of someone who died alone possessed some leftover tea. This Pokémon appears in hotels and houses.",
        fr: "Ce Pokémon naît quand l’âme d’une personne esseulée prend possession des restes de thé noir. Il apparaît dans les hôtels et les maisons.",
        es: "Surgen cuando el alma de alguien que haya muerto en soledad posee un té a medio beber. Aparecen en hoteles y residencias.",
        it: "Nasce quando l’anima di una persona morta in solitudine prende possesso di una tazza di tè lasciata a metà. Si palesa spesso in case e hotel.",
        de: "Die Seele eines einsam Verstorbenen hat von halb ausgetrunkenem Schwarztee Besitz ergriffen. Fatalitee zeigt sich in Hotels und Wohnhäusern.",
        "pt-br": "A alma de uma pessoa que morreu sozinha possuiu um resto de chá. Este Pokémon aparece em casas e hotéis.",
        "zh-tw": "死於孤獨的死者之魂附在了喝剩的紅茶上。會在旅館或民宅出現。",
        ja: "寂しく 死んだ者の 魂が飲み残しの 紅茶に 取り憑いた。ホテルや 民家に 現れる。",
        ko: "외롭게 죽은 자의 영혼이 마시다 남은 홍차에 깃들었다. 호텔이나 민가에 나타난다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/048",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/048",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/048",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/048",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/048",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/048",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/048",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/048",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/048"
    }
};

export default card;
