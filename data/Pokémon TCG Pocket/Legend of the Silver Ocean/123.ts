import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Tynamo",
        fr: "Anchwatt",
        es: "Tynamo",
        it: "Tynamo",
        de: "Zapplardin",
        "pt-br": "Tynamo",
        "zh-tw": "麻麻小魚",
        ja: "シビシラス",
        ko: "저리어"
    },
    illustrator: "Souichirou Gunjima",
    rarity: "One Shiny",
    category: "Pokemon",
    hp: 40,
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
                en: "Thunder Wave",
                fr: "Cage Éclair",
                es: "Onda Trueno",
                it: "Tuononda",
                de: "Donnerwelle",
                "pt-br": "Onda de Trovão",
                "zh-tw": "電磁波",
                ja: "でんじは",
                ko: "전기자석파"
            },
            cost: [
                "Lightning"
            ],
            damage: 10,
            effect: {
                en: "Flip a coin. If heads, your opponent's Active Pokémon is now Paralyzed.",
                fr: "Lancez une pièce. Si c'est face, le Pokémon Actif de votre adversaire est maintenant Paralysé.",
                es: "Lanza 1 moneda. Si sale cara, el Pokémon Activo de tu rival pasa a estar Paralizado.",
                it: "Lancia una moneta. Se esce testa, il Pokémon attivo del tuo avversario viene paralizzato.",
                de: "Wirf 1 Münze. Bei Kopf ist das Aktive Pokémon deines Gegners jetzt paralysiert.",
                "pt-br": "Jogue uma moeda. Se sair cara, o Pokémon Ativo do seu oponente agora estará Paralisado.",
                "zh-tw": "擲1次硬幣若為正面，則將對手的戰鬥寶可夢麻痺。",
                ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。",
                ko: "동전을 1번 던져서 앞면이 나오면 상대의 배틀 포켓몬을 마비로 만든다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "While one alone doesn't have much power, a chain of many Tynamo can be as powerful as lightning.",
        fr: "Tout seuls, ils ne dégagent pas beaucoup d’électricité, mais un banc d’Anchwatt produit la même puissance qu’un éclair.",
        es: "La electricidad de uno solo es insignificante, pero, si multitud de Tynamo se conectan, consiguen la potencia de un rayo.",
        it: "La carica elettrica di un Tynamo è debole, ma se più esemplari si uniscono raggiungono la potenza di un fulmine.",
        de: "Allein erzeugt es nur wenig Strom, doch wenn sich viele Zapplardin miteinander verbinden, gleicht ihre Kraft der eines Blitzes.",
        "pt-br": "Enquanto um sozinho não é tão poderoso, uma corrente de vários Tynamo pode ser tão forte quanto um raio.",
        "zh-tw": "１隻的電力雖小，但只要多隻麻麻小魚聚集在一起，威力便可媲美雷電。",
        ja: "１匹の 電力は 小さいがたくさんの シビシラスが つながると雷と 同じ 威力になる。",
        ko: "한 마리의 전력은 적지만 많은 저리어가 연결되면 번개와 같은 위력이 된다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/123",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/123",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/123",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/123",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/123",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/123",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/123",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/123",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/123"
    }
};

export default card;
