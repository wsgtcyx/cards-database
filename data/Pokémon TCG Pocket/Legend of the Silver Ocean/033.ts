import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Rotom",
        fr: "Motisma",
        es: "Rotom",
        it: "Rotom",
        de: "Rotom",
        "pt-br": "Rotom",
        "zh-tw": "洛托姆",
        ja: "ロトム",
        ko: "로토무"
    },
    illustrator: "Fujimoto Gold",
    rarity: "Two Diamond",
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
            damage: "10+",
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
    description: {
        en: "Its electricity-like body can enter some kinds of machines and take control in order to make mischief.",
        fr: "Son corps semblable à de l’électricité lui permet de prendre le contrôle de certains appareils ménagers pour jouer des tours aux autres.",
        es: "Con su cuerpo eléctrico puede infiltrarse en algunos aparatos para controlarlos y hacer travesuras.",
        it: "Il suo corpo simile all’elettricità può introdursi in alcuni apparecchi, di cui prende il controllo per combinare guai.",
        de: "Sein Körper ähnelt Elektrizität und erlaubt es ihm, in einige Geräte einzudringen, um dann damit für Chaos zu sorgen.",
        "pt-br": "Seu corpo elétrico pode penetrar em alguns tipos de máquinas e assumir o controle para fazer malvadezas.",
        "zh-tw": "如同電一般的身體能進到一部分的機器裡，並用其作為身體來惡作劇。",
        ja: "電気のような 体は 一部の機械に 入り込むことが できる。そして その体で いたずらする。",
        ko: "전기 같은 몸은 일부 기계에 들어갈 수 있다. 그리고 그 몸으로 장난을 친다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/033",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/033",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/033",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/033",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/033",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/033",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/033",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/033",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/033"
    }
};

export default card;
