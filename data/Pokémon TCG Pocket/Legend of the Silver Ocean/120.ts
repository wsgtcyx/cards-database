import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Golisopod",
        fr: "Sarmuraï",
        es: "Golisopod",
        it: "Golisopod",
        de: "Tectass",
        "pt-br": "Golisopod",
        "zh-tw": "具甲武者",
        ja: "グソクムシャ",
        ko: "갑주무사"
    },
    illustrator: "Souichirou Gunjima",
    rarity: "One Shiny",
    category: "Pokemon",
    hp: 120,
    types: [
        "Grass"
    ],
    stage: "Stage1",
    retreat: 2,
    weaknesses: [
        {
            type: "Fire",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Wimpod",
        fr: "Sovkipou",
        es: "Wimpod",
        it: "Wimpod",
        de: "Reißlaus",
        "pt-br": "Wimpod",
        "zh-tw": "膽小蟲",
        ja: "コソクムシ",
        ko: "꼬시레"
    },
    attacks: [
        {
            name: {
                en: "Armor Press",
                fr: "Pression Cuirassée",
                es: "Presión Armadura",
                it: "Pressarmatura",
                de: "Panzerpresse",
                "pt-br": "Compressão de Armadura",
                "zh-tw": "盔甲壓制",
                ja: "アーマープレス",
                ko: "아머프레스"
            },
            cost: [
                "Grass",
                "Grass",
                "Colorless"
            ],
            damage: 60,
            effect: {
                en: "During your opponent's next turn, this Pokémon takes -30 damage from attacks.",
                fr: "Pendant le prochain tour de votre adversaire, ce Pokémon subit -30 dégâts provenant des attaques.",
                es: "Durante el próximo turno de tu rival, los ataques hacen -30 puntos de daño a este Pokémon.",
                it: "Durante il prossimo turno del tuo avversario, questo Pokémon subisce -30 danni dagli attacchi.",
                de: "Während des nächsten Zuges deines Gegners werden diesem Pokémon durch Attacken – 30 Schadenspunkte zugefügt.",
                "pt-br": "Durante o próximo turno do seu oponente, este Pokémon receberá -30 pontos de dano de ataques.",
                "zh-tw": "在下個對手的回合，這隻寶可夢受到招式的傷害-30點。",
                ja: "次の相手の番、このポケモンが受けるワザのダメージを-30する。",
                ko: "상대의 다음 차례에 이 포켓몬이 받는 기술의 데미지를 -30한다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "It will do anything to win, taking advantage of every opening and finishing opponents off with the small claws on its front legs.",
        fr: "Il ne recule devant rien pour gagner. Il profite de l’inattention de son adversaire pour lui administrer un coup décisif de ses petites griffes antérieures.",
        es: "Hace lo que sea por conseguir la victoria. Si el rival se descuida, aprovecha para asestarle un golpe letal con sus pequeñas garras frontales.",
        it: "È disposto a tutto per vincere. Colpisce l’avversario quando abbassa la guardia e lo finisce con i piccoli artigli degli arti anteriori.",
        de: "Es schreckt vor nichts zurück, um zu gewinnen. Sieht es eine Chance, schlägt es zu und gibt dem Opfer mit seinen Klauen schließlich den Rest.",
        "pt-br": "É capaz de fazer qualquer coisa pela vitória e aproveita todas as oportunidades para acabar com seus oponentes usando suas pequenas garras em suas patas dianteiras.",
        "zh-tw": "為了勝利不擇手段。會看準敵人疏忽的時機，用前腳上的小爪子解決對方。",
        ja: "勝つためには 手段を 問わない。 相手の 隙を ついて 前脚の 小さな ツメで とどめを 刺す。",
        ko: "이기기 위해서는 수단을 가리지 않는다. 상대의 빈틈을 찌른 뒤 앞발의 작은 발톱으로 마무리한다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/120",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/120",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/120",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/120",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/120",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/120",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/120",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/120",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/120"
    }
};

export default card;
