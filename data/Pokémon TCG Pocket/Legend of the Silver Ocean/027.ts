import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Mareanie",
        fr: "Vorastérie",
        es: "Mareanie",
        it: "Mareanie",
        de: "Garstella",
        "pt-br": "Mareanie",
        "zh-tw": "好壞星",
        ja: "ヒドイデ",
        ko: "시마사리"
    },
    illustrator: "Sanosuke Sakuma",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 60,
    types: [
        "Water"
    ],
    stage: "Basic",
    retreat: 1,
    weaknesses: [
        {
            type: "Lightning",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Peck",
                fr: "Picpic",
                es: "Picotazo",
                it: "Beccata",
                de: "Pikser",
                "pt-br": "Bicada",
                "zh-tw": "啄",
                ja: "つつく",
                ko: "쪼기"
            },
            cost: [
                "Water"
            ],
            damage: 20
        }
    ],
    abilities: [],
    description: {
        en: "This Pokémon wanders the seaside looking for food. It often gets electric shocks from broken Pincurchin spines that it tries to eat.",
        fr: "Il erre en bord de mer en quête de nourriture. Il s’électrocute souvent en essayant de manger des épines de Wattapik trouvées par terre.",
        es: "Vaga por las orillas en busca de sustento. Suele llevarse calambrazos al intentar comerse las púas rotas de Pincurchin que encuentra.",
        it: "Vaga qua e là per le spiagge in cerca di prede. Di tanto in tanto cerca di mangiarsi un aculeo caduto da un Pincurchin e prende la scossa.",
        de: "Auf Futtersuche wandert es an Küsten entlang. Versucht es, abgebrochene Britzigel-Stacheln zu essen, bekommt es oft einen elektrischen Schlag.",
        "pt-br": "Este Pokémon vaga pelo litoral em busca de comida. Sempre leva choques elétricos dos espinhos quebrados de Pincurchin que tenta comer.",
        "zh-tw": "會在海邊徘徊覓食。不時都會因為要吃啪嚓海膽斷掉的刺而被電得發麻。",
        ja: "エサを 探し 海辺を うろつく。折れた バチンウニの トゲを食べようとして よく 痺れている。",
        ko: "먹이를 찾아 해변을 배회한다. 부러진 찌르성게의 가시를 먹으려다 마비되어 있는 경우가 많다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/027",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/027",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/027",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/027",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/027",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/027",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/027",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/027",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/027"
    }
};

export default card;
