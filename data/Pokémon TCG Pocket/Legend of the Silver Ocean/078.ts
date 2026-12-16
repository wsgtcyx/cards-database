import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Pidgeot",
        fr: "Roucarnage",
        es: "Pidgeot",
        it: "Pidgeot",
        de: "Tauboss",
        "pt-br": "Pidgeot",
        "zh-tw": "大比鳥",
        ja: "ピジョット",
        ko: "피죤투"
    },
    illustrator: "Tomokazu Komiya",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 130,
    types: [
        "Colorless"
    ],
    stage: "Stage2",
    retreat: 1,
    weaknesses: [
        {
            type: "Lightning",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Pidgeotto",
        fr: "Roucoups",
        es: "Pidgeotto",
        it: "Pidgeotto",
        de: "Tauboga",
        "pt-br": "Pidgeotto",
        "zh-tw": "比比鳥",
        ja: "ピジョン",
        ko: "피죤"
    },
    attacks: [
        {
            name: {
                en: "Wing Attack",
                fr: "Cru-Ailes",
                es: "Ataque Ala",
                it: "Attacco d'Ala",
                de: "Flügelschlag",
                "pt-br": "Ataque de Asa",
                "zh-tw": "翅膀攻擊",
                ja: "つばさでうつ",
                ko: "날개치기"
            },
            cost: [
                "Colorless",
                "Colorless"
            ],
            damage: 70
        }
    ],
    abilities: [
        {
            name: {
                en: "Mach Draw",
                fr: "Pioche Fulgurante",
                es: "Robo Mach",
                it: "Pescata Mach",
                de: "Tempoziehen",
                "pt-br": "Compra Supersônica",
                "zh-tw": "音速抽出",
                ja: "マッハドロー",
                ko: "마하 드로"
            },
            effect: {
                en: "Once during your turn, you may use this Ability. Draw a card.",
                fr: "Une fois pendant votre tour, vous pouvez utiliser ce talent. Piochez une carte.",
                es: "Una vez durante tu turno, puedes usar esta habilidad. Roba 1 carta.",
                it: "Una sola volta durante il tuo turno, puoi usare questa abilità. Pesca una carta.",
                de: "Einmal während deines Zuges kannst du diese Fähigkeit einsetzen. Ziehe 1 Karte.",
                "pt-br": "Uma vez durante o seu turno, você poderá usar esta Habilidade. Compre 1 carta.",
                "zh-tw": "在自己的回合時，可使用1次。從自己的牌庫抽出1張卡。",
                ja: "自分の番に1回使える。自分の山札を1枚引く。",
                ko: "자신의 차례에 1번 사용할 수 있다. 자신의 덱을 1장 뽑는다."
            },
            type: "Ability"
        }
    ],
    description: {
        en: "When hunting, it skims the surface of water at high speed to pick off unwary prey such as Magikarp.",
        fr: "Il survole la surface de l’eau pour repérer une proie et plonge en piqué pour l’attraper.",
        es: "Cuando caza, vuela muy deprisa a ras del agua y sorprende a inocentes presas como Magikarp.",
        it: "Quando caccia, vola velocissimo sul pelo dell’acqua e cattura ignare prede come Magikarp.",
        de: "Dieses Pokémon schnellt bei der Jagd blitzschnell unter Wasser, um seine ahnungslose Beute zu fangen.",
        "pt-br": "Quando caça, bate na superfície da água em alta velocidade para capturar presas desavisadas, como Magikarp.",
        "zh-tw": "覓食的時候，會貼著水面飛掠而過，抓起鯉魚王等獵物。",
        ja: "エサを 探すとき 水面 すれすれを 滑るように 飛んで コイキングなどを わしづかみにする。",
        ko: "먹이를 찾을 때 수면을 아슬아슬하게 미끄러지듯 날아 잉어킹 등을 움켜잡는다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/078",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/078",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/078",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/078",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/078",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/078",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/078",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/078",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/078"
    }
};

export default card;
