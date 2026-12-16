import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Bisharp",
        fr: "Scalproie",
        es: "Bisharp",
        it: "Bisharp",
        de: "Caesurio",
        "pt-br": "Bisharp",
        "zh-tw": "劈斬司令",
        ja: "キリキザン",
        ko: "절각참"
    },
    illustrator: "kawayoo",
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
            type: "Grass",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Pawniard",
        fr: "Scalpion",
        es: "Pawniard",
        it: "Pawniard",
        de: "Gladiantri",
        "pt-br": "Pawniard",
        "zh-tw": "駒刀小兵",
        ja: "コマタナ",
        ko: "자망칼"
    },
    attacks: [
        {
            name: {
                en: "Slashing Strike",
                fr: "Coup Déchirant",
                es: "Golpe Cuchillazo",
                it: "Lacerattacco",
                de: "Schlitzender Schlag",
                "pt-br": "Ataque Cortante",
                "zh-tw": "猛擊在地",
                ja: "スラッシュダウン",
                ko: "슬래시다운"
            },
            cost: [
                "Darkness",
                "Colorless"
            ],
            damage: 90,
            effect: {
                en: "During your next turn, this Pokémon can't use Slashing Strike.",
                fr: "Pendant votre prochain tour, ce Pokémon ne peut pas utiliser Coup Déchirant.",
                es: "Durante tu próximo turno, este Pokémon no puede usar Golpe Cuchillazo.",
                it: "Durante il tuo prossimo turno, questo Pokémon non può usare Lacerattacco.",
                de: "Während deines nächsten Zuges kann dieses Pokémon Schlitzender Schlag nicht einsetzen.",
                "pt-br": "Durante o seu próximo turno, este Pokémon não poderá usar Ataque Cortante.",
                "zh-tw": "在下個自己的回合，這隻寶可夢無法使用「猛擊在地」。",
                ja: "次の自分の番、このポケモンは「スラッシュダウン」が使えない。",
                ko: "자신의 다음 차례에 이 포켓몬은 「슬래시다운」을 사용할 수 없다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "This Pokémon commands a group of several Pawniard. Groups that are defeated in territorial disputes are absorbed by the winning side.",
        fr: "Il dirige des cohortes de Scalpion. Les groupes qui sont vaincus lors de guerres de territoires rejoignent les vainqueurs.",
        es: "Dirige a varios Pawniard para conformar grupos. Tras una disputa territorial, el grupo victorioso incorpora a los vencidos.",
        it: "Comanda dei gruppi di Pawniard. I gruppi che risultano perdenti nelle lotte per il territorio vengono assorbiti dai vincitori.",
        de: "Es dient als Anführer einer Schar Gladiantri. Nach Revierkämpfen werden die Verlierer in die Gewinnerschar assimiliert.",
        "pt-br": "Este Pokémon lidera um grupo de Pawniard. Os grupos que são derrotados em disputas territoriais são incorporados ao lado vencedor.",
        "zh-tw": "率領駒刀小兵成群結隊。輸掉賭上地盤之爭的群體，會一個接一個地遭到吸收。",
        ja: "コマタナを 率いて 群れを 成す。縄張りを 賭けて 争い 負けた群れは 吸収されていくのだ。",
        ko: "자망칼을 거느리며 무리를 만든다. 영역을 건 싸움에서 진 무리는 이긴 쪽에 흡수된다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/065",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/065",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/065",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/065",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/065",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/065",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/065",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/065",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/065"
    }
};

export default card;
