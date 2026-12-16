import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Wishiwashi",
        fr: "Froussardine",
        es: "Wishiwashi",
        it: "Wishiwashi",
        de: "Lusardin",
        "pt-br": "Wishiwashi",
        "zh-tw": "弱丁魚",
        ja: "ヨワシ",
        ko: "약어리"
    },
    illustrator: "sui",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 30,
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
                en: "Dive",
                fr: "Plongée",
                es: "Buceo",
                it: "Sub",
                de: "Taucher",
                "pt-br": "Mergulho",
                "zh-tw": "潛水",
                ja: "ダイビング",
                ko: "다이빙"
            },
            cost: [
                "Water"
            ],
            damage: 40,
            effect: {
                en: "Flip a coin. If heads, during your opponent's next turn, prevent all damage from—and effects of—attacks done to this Pokémon.",
                fr: "Lancez une pièce. Si c'est face, pendant le prochain tour de votre adversaire, évitez tous les dégâts et les effets d'attaques infligés à ce Pokémon.",
                es: "Lanza 1 moneda. Si sale cara, durante el próximo turno de tu rival, evita todo el daño y todos los efectos de los ataques infligidos a este Pokémon.",
                it: "Lancia una moneta. Se esce testa, durante il prossimo turno del tuo avversario, previeni sia i danni che gli effetti degli attacchi inflitti a questo Pokémon.",
                de: "Wirf 1 Münze. Verhindere bei Kopf während des nächsten Zuges deines Gegners allen Schaden durch und alle Effekte von Attacken, die diesem Pokémon zugefügt werden.",
                "pt-br": "Jogue uma moeda. Se sair cara, durante o próximo turno do seu oponente, previna todo o dano e os efeitos de ataques causados a este Pokémon.",
                "zh-tw": "擲1次硬幣若為正面，則在下個對手的回合，這隻寶可夢不會受到招式的傷害與效果的影響。",
                ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。",
                ko: "동전을 1번 던져서 앞면이 나오면 상대의 다음 차례에 이 포켓몬은 기술의 데미지나 효과를 받지 않는다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "Individually, they're incredibly weak. It's by gathering up into schools that they're able to confront opponents.",
        fr: "Individuellement, ils sont très faibles. Ils ont donc développé une tactique de déplacement en banc pour résister aux ennemis.",
        es: "Debido a su manifiesta debilidad cuando van solos, han adquirido la capacidad de agruparse en bancos a la hora de enfrentarse a un enemigo.",
        it: "Presi singolarmente sono estremamente deboli. Ciò li ha portati ad acquisire l’abilità di formare un banco quando affrontano il nemico.",
        de: "Weil es alleine unheimlich schwach ist, hat es die Fähigkeit erworben, einen Schwarm zu formen. So kann es sich seinen Gegnern stellen.",
        "pt-br": "Quando estão sozinhos, são extremamente fracos. Formam cardumes para confrontar os seus oponentes.",
        "zh-tw": "單獨１隻十分弱小，所以學會了透過群體行動，來對抗敵人的能力。",
        ja: "１匹では とても ひ弱なため 群れることで 敵に 立ち向かう 能力を 獲得した。",
        ko: "1마리로는 너무나도 허약해서 무리를 지어 상대에게 맞서는 능력을 습득했다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/026",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/026",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/026",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/026",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/026",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/026",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/026",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/026",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/026"
    }
};

export default card;
