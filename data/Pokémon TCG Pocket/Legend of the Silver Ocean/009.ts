import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Dhelmise",
        fr: "Sinistrail",
        es: "Dhelmise",
        it: "Dhelmise",
        de: "Moruda",
        "pt-br": "Dhelmise",
        "zh-tw": "破破舵輪",
        ja: "ダダリン",
        ko: "타타륜"
    },
    illustrator: "Midori Harada",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 100,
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
                en: "Push Down",
                fr: "Recul",
                es: "Oprimir",
                it: "Spintonare",
                de: "Runterdrücken",
                "pt-br": "Rebaixar",
                "zh-tw": "推倒",
                ja: "つきとばす",
                ko: "들이밀치기"
            },
            cost: [
                "Grass",
                "Grass"
            ],
            damage: 50,
            effect: {
                en: "Switch out your opponent's Active Pokémon to the Bench. (Your opponent chooses the new Active Pokémon.)",
                fr: "Échangez le Pokémon Actif de votre adversaire avec l'un de ses Pokémon de Banc. (Votre adversaire choisit le nouveau Pokémon Actif.)",
                es: "Mueve el Pokémon Activo de tu rival a la Banca. (Tu rival elige el nuevo Pokémon Activo).",
                it: "Sposta il Pokémon attivo del tuo avversario nella sua panchina. Il tuo avversario sceglie il nuovo Pokémon attivo.",
                de: "Wechsle das Aktive Pokémon deines Gegners auf seine Bank aus. (Dein Gegner wählt das neue Aktive Pokémon.)",
                "pt-br": "Mande o Pokémon Ativo do seu oponente para o Banco. (O seu oponente escolhe o novo Pokémon Ativo.)",
                "zh-tw": "將對手的戰鬥寶可夢與備戰寶可夢互換。[由對手選擇放置於戰鬥場的寶可夢。]",
                ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］",
                ko: "상대의 배틀 포켓몬을 벤치 포켓몬과 교체한다. (배틀필드로 내보낼 포켓몬은 상대가 선택한다.)"
            }
        }
    ],
    abilities: [],
    description: {
        en: "After a piece of seaweed merged with debris from a sunken ship, it was reborn as this ghost Pokémon.",
        fr: "Ce Pokémon Spectre naît lorsque les algues dérivant au fond de l’océan se fixent sur des morceaux d’épaves de navire.",
        es: "Este Pokémon de tipo Fantasma no es sino la reencarnación de las algas que flotan a la deriva y arrastran consigo vestigios de barcos hundidos.",
        it: "Alcune alghe, impigliandosi a dei pezzi di relitti sul fondo del mare, si sono tramutate in questo Pokémon di tipo Spettro.",
        de: "Dieses Geister-Pokémon entstand, als sich vom Meeresgrund stammendes Seegras auf Bruchstücken eines Schiffswracks ablagerte.",
        "pt-br": "Depois que um pedaço de alga marinha se fundiu a destroços de um navio naufragado, renasceu como este Pokémon fantasma.",
        "zh-tw": "在海底飄蕩的海藻吸收了沉船的零件後轉生而成的幽靈寶可夢。",
        ja: "海底を 漂う 藻屑が 沈没船の 部品を 取りこんで ゴーストポケモンに 生まれ変わった。",
        ko: "해저를 떠도는 해초가 침몰선의 부품을 거두어들여서 고스트포켓몬으로 다시 태어났다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/009",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/009",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/009",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/009",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/009",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/009",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/009",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/009",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/009"
    }
};

export default card;
