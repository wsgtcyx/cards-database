import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Wimpod",
        fr: "Sovkipou",
        es: "Wimpod",
        it: "Wimpod",
        de: "Reißlaus",
        "pt-br": "Wimpod",
        "zh-tw": "膽小蟲",
        ja: "コソクムシ",
        ko: "꼬시레"
    },
    illustrator: "Souichirou Gunjima",
    rarity: "One Shiny",
    category: "Pokemon",
    hp: 70,
    types: [
        "Grass"
    ],
    stage: "Basic",
    retreat: 2,
    weaknesses: [
        {
            type: "Fire",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Ram",
                fr: "Collision",
                es: "Apisonar",
                it: "Carica",
                de: "Ramme",
                "pt-br": "Aríete",
                "zh-tw": "衝撞",
                ja: "ぶつかる",
                ko: "부딪치기"
            },
            cost: [
                "Grass",
                "Colorless"
            ],
            damage: 40
        }
    ],
    abilities: [],
    description: {
        en: "It's nature's cleaner—it eats anything and everything, including garbage and rotten things. The ground near its nest is always clean.",
        fr: "Ce véritable nettoyeur de la nature mange tout, même la nourriture avariée et les déchets. Les environs de son nid sont toujours impeccables.",
        es: "Hace de barrendero natural al ir devorándolo todo, basura y podredumbre incluidas. Alrededor de su nido reina siempre la mayor pulcritud.",
        it: "Poiché mangia di tutto, anche immondizia e sostanze putrescenti, è detto lo spazzino della natura. Attorno alla sua tana regna la pulizia.",
        de: "Sie sind natürliche Reinigungskräfte und fressen alles, inklusive vergammeltem Essen und Müll. In der Nähe ihrer Nester ist es immer sauber.",
        "pt-br": "Este Pokémon é o faxineiro da natureza e come de tudo, até lixo e coisas estragadas. A área ao redor do seu ninho está sempre limpa.",
        "zh-tw": "無論是腐爛的東西還是垃圾都能吃光光，是大自然的清道夫。巢穴附近總是保持乾淨。",
        ja: "腐ったものや ゴミでも なんでも 食べまわる 自然の 掃除屋。 巣の まわりは いつも きれい。",
        ko: "상한 것이든 쓰레기든 닥치는 대로 먹어 치우는 자연의 청소부. 둥지 주변은 언제나 깨끗하다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/119",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/119",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/119",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/119",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/119",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/119",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/119",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/119",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/119"
    }
};

export default card;
