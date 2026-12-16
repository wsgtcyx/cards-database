import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Alolan Raichu",
        fr: "Raichu d'Alola",
        es: "Raichu de Alola",
        it: "Raichu di Alola",
        de: "Alola-Raichu",
        "pt-br": "Raichu de Alola",
        "zh-tw": "阿羅拉雷丘",
        ja: "アローラライチュウ",
        ko: "알로라 라이츄"
    },
    illustrator: "Kouki Saitou",
    rarity: "Three Diamond",
    category: "Pokemon",
    hp: 110,
    types: [
        "Lightning"
    ],
    stage: "Stage1",
    retreat: 2,
    weaknesses: [
        {
            type: "Fighting",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Pikachu",
        fr: "Pikachu",
        es: "Pikachu",
        it: "Pikachu",
        de: "Pikachu",
        "pt-br": "Pikachu",
        "zh-tw": "皮卡丘",
        ja: "ピカチュウ",
        ko: "피카츄"
    },
    attacks: [
        {
            name: {
                en: "Zip-Zap Surfing",
                fr: "Surf Électrisant",
                es: "Surfeo Electrizante",
                it: "Elettrosurf",
                de: "Schockwellensurfer",
                "pt-br": "Surfe Eletrizado",
                "zh-tw": "麻麻衝浪",
                ja: "ビリビリサーフ",
                ko: "찌리리서핑"
            },
            cost: [
                "Lightning",
                "Lightning",
                "Lightning"
            ],
            damage: 80,
            effect: {
                en: "During this turn, if this Pokémon moved from your Bench to the Active Spot, your opponent's Active Pokémon is now Paralyzed.",
                fr: "Pendant ce tour, si ce Pokémon a été déplacé de votre Banc vers le Poste Actif, le Pokémon Actif de votre adversaire est maintenant Paralysé.",
                es: "Si este Pokémon se ha movido de tu Banca al Puesto Activo en este turno, el Pokémon Activo de tu rival pasa a estar Paralizado.",
                it: "Durante questo turno, se questo Pokémon si è spostato dalla tua panchina in posizione attiva, il Pokémon attivo del tuo avversario viene paralizzato.",
                de: "Wenn dieses Pokémon während dieses Zuges von deiner Bank in die Aktive Position gewechselt ist, ist das Aktive Pokémon deines Gegners jetzt paralysiert.",
                "pt-br": "Durante este turno, se este Pokémon foi movido do seu Banco para o Campo Ativo, o Pokémon Ativo do seu oponente agora estará Paralisado.",
                "zh-tw": "在這個回合，若從備戰區將這隻寶可夢放置於戰鬥場，則將對手的戰鬥寶可夢麻痺。",
                ja: "この番、このポケモンがベンチからバトル場に出ていたなら、相手のバトルポケモンをマヒにする。",
                ko: "이 차례에 이 포켓몬이 벤치에서 배틀필드로 나왔다면 상대의 배틀 포켓몬을 마비로 만든다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "It's believed that the weather, climate, and food of the Alola region all play a part in causing Pikachu to evolve into this form of Raichu.",
        fr: "Les chercheurs supposent qu’il a évolué ainsi à cause de la nourriture et du climat d’Alola.",
        es: "Se cree que Raichu adoptó esta forma en Alola debido a las distintas condiciones topográficas, meteorológicas y alimentarias de la región.",
        it: "Si pensa che la sua evoluzione in questa forma particolare sia dovuta al cibo, all'ambiente e al clima della regione di Alola.",
        de: "Man vermutet, das Wetter, das Klima und die Nahrungsmittel der Alola-Region seien der Grund für diese Entwicklung.",
        "pt-br": "Acredita-se que o clima e a comida da região de Alola desempenham um papel na evolução de Pikachu para esta forma de Raichu.",
        "zh-tw": "人們認為，牠會進化成這個樣子，是受到了阿羅拉地區的氣候、風土以及食物的影響。",
        ja: "アローラ地方の 気候と 風土と エサが 原因で この 姿に 進化すると 考えられている。",
        ko: "알로라지방의 기후와 풍토 그리고 먹이가 이런 모습으로 진화하게 된 원인으로 여겨지고 있다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/030",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/030",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/030",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/030",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/030",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/030",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/030",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/030",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/030"
    }
};

export default card;
