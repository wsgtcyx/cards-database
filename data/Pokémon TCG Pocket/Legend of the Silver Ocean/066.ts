import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Kingambit",
        fr: "Scalpereur",
        es: "Kingambit",
        it: "Kingambit",
        de: "Gladimperio",
        "pt-br": "Kingambit",
        "zh-tw": "仆斬將軍",
        ja: "ドドゲザン",
        ko: "대도각참"
    },
    illustrator: "Ryota Murayama",
    rarity: "Three Diamond",
    category: "Pokemon",
    hp: 150,
    types: [
        "Darkness"
    ],
    stage: "Stage2",
    retreat: 3,
    weaknesses: [
        {
            type: "Grass",
            value: "+20"
        }
    ],
    evolveFrom: {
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
                "Colorless",
                "Colorless"
            ],
            damage: 130,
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
        en: "Only a Bisharp that stands above all others in its vast army can evolve into Kingambit.",
        fr: "Seul un Scalproie qui s’est hissé au plus haut rang d’une grande armée peut évoluer en Scalpereur.",
        es: "Solo el Bisharp más destacado entre las filas de cada gran ejército tiene el honor de evolucionar a Kingambit.",
        it: "Solo il Bisharp che si erge alla vetta della propria armata può evolversi in Kingambit.",
        de: "Allein das Caesurio an der Spitze seiner riesigen Armee kann sich zu Gladimperio entwickeln.",
        "pt-br": "Apenas um Bisharp que se destaque dentre um exército vasto conseguirá evoluir para Kingambit.",
        "zh-tw": "在勢力浩大的軍團中，唯有站上頂點的那１隻劈斬司令，才能進化成仆斬將軍。",
        ja: "ドドゲザンに 進化できるのは大軍勢の 頂点に 立った１匹の キリキザンだけなのだ。",
        ko: "큰 군세의 정점에 올라선 단 한 마리의 절각참만이 대도각참으로 진화할 수 있다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/066",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/066",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/066",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/066",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/066",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/066",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/066",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/066",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/066"
    }
};

export default card;
