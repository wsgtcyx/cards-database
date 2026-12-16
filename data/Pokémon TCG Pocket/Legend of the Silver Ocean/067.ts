import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Skrelp",
        fr: "Venalgue",
        es: "Skrelp",
        it: "Skrelp",
        de: "Algitt",
        "pt-br": "Skrelp",
        "zh-tw": "垃垃藻",
        ja: "クズモー",
        ko: "수레기"
    },
    illustrator: "Tomokazu Komiya",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 60,
    types: [
        "Darkness"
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
                en: "Spit Poison",
                fr: "Crache-Venin",
                es: "Escupir Veneno",
                it: "Sputaveleno",
                de: "Giftspucke",
                "pt-br": "Cuspe Venenoso",
                "zh-tw": "毒液",
                ja: "どくえき",
                ko: "독액"
            },
            cost: [
                "Darkness"
            ],
            effect: {
                en: "Your opponent's Active Pokémon is now Poisoned.",
                fr: "Le Pokémon Actif de votre adversaire est maintenant Empoisonné.",
                es: "El Pokémon Activo de tu rival pasa a estar Envenenado.",
                it: "Il Pokémon attivo del tuo avversario viene avvelenato.",
                de: "Das Aktive Pokémon deines Gegners ist jetzt vergiftet.",
                "pt-br": "O Pokémon Ativo do seu oponente agora está Envenenado.",
                "zh-tw": "將對手的戰鬥寶可夢中毒。",
                ja: "相手のバトルポケモンをどくにする。",
                ko: "상대의 배틀 포켓몬을 독으로 만든다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "Skrelp evades its enemies by hiding amid drifting seaweed. It eats rotten seaweed to create its poison.",
        fr: "Il dissimule sa présence en se mêlant aux algues qui flottent à la surface et mange celles qui sont en décomposition pour en faire du poison.",
        es: "Se oculta de sus enemigos mezclándose con las algas que flotan a la deriva. Elabora su veneno a partir de las algas podridas que ingiere.",
        it: "Galleggia nel mare fra le alghe fluttuanti per nascondersi agli occhi dei nemici. Genera il suo veleno divorando alghe putrefatte.",
        de: "Algitt versteckt sich zwischen im Meer treibenden Algen vor Feinden. Es frisst verfaulten Seetang, um Gift herzustellen.",
        "pt-br": "Skrelp se esconde em algas flutuantes para escapar dos inimigos. Alimenta-se de alga pútrida para criar o seu veneno.",
        "zh-tw": "會把自己混進海上飄蕩的海藻屑裡以避開敵人的耳目。吃下腐爛的海藻後便能製造毒素。",
        ja: "海に 漂う 藻屑に 紛れて敵の 目を ごまかす。 腐った海藻を 食べて 毒を 作る。",
        ko: "바다에 떠 있는 해초에 섞여서 적의 눈을 속인다. 썩은 해초를 먹어서 독을 만든다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/067",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/067",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/067",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/067",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/067",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/067",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/067",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/067",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/067"
    }
};

export default card;
