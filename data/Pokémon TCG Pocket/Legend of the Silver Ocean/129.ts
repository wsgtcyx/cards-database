import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Rotom ex",
        fr: "Motisma-ex",
        es: "Rotom ex",
        it: "Rotom-ex",
        de: "Rotom-ex",
        "pt-br": "Rotom ex",
        "zh-tw": "洛托姆ex",
        ja: "ロトムex",
        ko: "로토무 ex"
    },
    illustrator: "PLANETA CG Works",
    rarity: "Two Shiny",
    category: "Pokemon",
    hp: 120,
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
    suffix: "EX",
    attacks: [
        {
            name: {
                en: "Junk Spark",
                fr: "Étincelle Récup",
                es: "Chispazo Chatarrero",
                it: "Rottami Scintillanti",
                de: "Schrottfunken",
                "pt-br": "Fagulha de Tralha",
                "zh-tw": "廢品電光",
                ja: "ジャンクスパーク",
                ko: "정크스파크"
            },
            cost: [
                "Lightning",
                "Lightning"
            ],
            damage: "30+",
            effect: {
                en: "This attack does 10 more damage for each Item card in your discard pile.",
                fr: "Cette attaque inflige 10 dégâts supplémentaires pour chaque carte Objet dans votre pile de défausse.",
                es: "Este ataque hace 10 puntos de daño más por cada carta de Objeto en tu pila de descartes.",
                it: "Questo attacco infligge 10 danni in più per ogni carta Strumento nella tua pila degli scarti.",
                de: "Diese Attacke fügt für jede Itemkarte in deinem Ablagestapel 10 Schadenspunkte mehr zu.",
                "pt-br": "Este ataque causa 10 pontos de dano a mais para cada carta de Item na sua pilha de descarte.",
                "zh-tw": "增加自己的棄牌區的物品卡張數×10點傷害。",
                ja: "自分のトラッシュにあるグッズの枚数×10ダメージ追加。",
                ko: "자신의 트래쉬에 있는 아이템의 장수 × 10데미지를 추가한다."
            }
        }
    ],
    abilities: [],
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/129",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/129",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/129",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/129",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/129",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/129",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/129",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/129",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/129"
    }
};

export default card;
