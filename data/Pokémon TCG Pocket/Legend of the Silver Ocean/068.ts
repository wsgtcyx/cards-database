import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Dragalge",
        fr: "Kravarech",
        es: "Dragalge",
        it: "Dragalge",
        de: "Tandrak",
        "pt-br": "Dragalge",
        "zh-tw": "毒藻龍",
        ja: "ドラミドロ",
        ko: "드래캄"
    },
    illustrator: "NC Empire",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 90,
    types: [
        "Darkness"
    ],
    stage: "Stage1",
    retreat: 1,
    weaknesses: [
        {
            type: "Fighting",
            value: "+20"
        }
    ],
    evolveFrom: {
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
    attacks: [
        {
            name: {
                en: "Smokescreen",
                fr: "Brouillard",
                es: "Pantalla de Humo",
                it: "Muro di Fumo",
                de: "Rauchwolke",
                "pt-br": "Cortina de Fumaça",
                "zh-tw": "煙幕",
                ja: "えんまく",
                ko: "연막"
            },
            cost: [
                "Darkness"
            ],
            damage: 40,
            effect: {
                en: "During your opponent's next turn, if the Defending Pokémon tries to use an attack, your opponent flips a coin. If tails, that attack doesn't happen.",
                fr: "Pendant le prochain tour de votre adversaire, si le Pokémon Défenseur essaie d'utiliser une attaque, votre adversaire lance une pièce. Si c'est pile, l'attaque n'est pas lancée.",
                es: "Durante el próximo turno de tu rival, si el Pokémon Defensor intenta usar un ataque, tu rival lanza 1 moneda. Si sale cruz, ese ataque no se lleva a cabo.",
                it: "Durante il prossimo turno del tuo avversario, se il Pokémon difensore prova a usare un attacco, il tuo avversario lancia una moneta. Se esce croce, quell'attacco non avviene.",
                de: "Wenn das Verteidigende Pokémon während des nächsten Zuges deines Gegners versucht, eine Attacke einzusetzen, wirft dein Gegner 1 Münze. Bei Zahl wird jene Attacke nicht ausgeführt.",
                "pt-br": "Durante o próximo turno do seu oponente, se o Pokémon Defensor tentar usar um ataque, seu oponente jogará uma moeda. Se sair coroa, aquele ataque não acontecerá.",
                "zh-tw": "在下個對手的回合，若受到這個招式的寶可夢使用招式時，對手擲1次硬幣。若為反面，則該招式失敗。",
                ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。",
                ko: "상대의 다음 차례에 이 기술을 받은 포켓몬이 기술을 사용할 때 상대는 동전을 1번 던진다. 뒷면이 나오면 그 기술은 실패한다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "Using a liquid poison, Dragalge indiscriminately attacks anything that wanders into its territory. This poison can corrode the undersides of boats.",
        fr: "Il attaque tout intrus pénétrant sur son territoire avec un poison si puissant qu’il est capable de dissoudre la coque des bateaux.",
        es: "Ataca indiscriminadamente a quien ose invadir su territorio escupiéndole un veneno tan cáustico que es capaz de corroer el casco de un barco.",
        it: "Attacca chiunque osi entrare nel suo territorio con un veleno talmente potente da corrodere persino il fondo delle barche.",
        de: "Die giftige Flüssigkeit, mit der es wahllos jeden Eindringling in seinem Revier angreift, ist ätzend genug, um sich durch Schiffsrümpfe zu fressen.",
        "pt-br": "Dragalge usa um líquido venenoso para atacar indiscriminadamente qualquer um que invadir seu território. O veneno pode corroer cascos de barcos.",
        "zh-tw": "會不分青紅皂白地用毒液攻擊闖入自己地盤的對手。毒液所含的劇毒能夠腐蝕船底。",
        ja: "縄張りに 入り込んだ 相手を見境なく 毒液で 攻撃。船底を 腐らせる 猛毒だ。",
        ko: "영역에 들어온 상대를 다짜고짜 독액으로 공격한다. 배의 밑바닥을 썩게 만드는 맹독을 지녔다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/068",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/068",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/068",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/068",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/068",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/068",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/068",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/068",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/068"
    }
};

export default card;
