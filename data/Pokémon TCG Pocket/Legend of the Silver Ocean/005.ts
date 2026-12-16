import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Venomoth",
        fr: "Aéromite",
        es: "Venomoth",
        it: "Venomoth",
        de: "Omot",
        "pt-br": "Venomoth",
        "zh-tw": "摩魯蛾",
        ja: "モルフォン",
        ko: "도나리"
    },
    illustrator: "Kagemaru Himeno",
    rarity: "Three Diamond",
    category: "Pokemon",
    hp: 80,
    types: [
        "Grass"
    ],
    stage: "Stage1",
    retreat: 1,
    weaknesses: [
        {
            type: "Fire",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Venonat",
        fr: "Mimitoss",
        es: "Venonat",
        it: "Venonat",
        de: "Bluzuk",
        "pt-br": "Venonat",
        "zh-tw": "毛球",
        ja: "コンパン",
        ko: "콘팡"
    },
    attacks: [
        {
            name: {
                en: "Flap",
                fr: "Battement",
                es: "Aleteo",
                it: "Alabattito",
                de: "Flattern",
                "pt-br": "Asa",
                "zh-tw": "羽擊",
                ja: "はばたく",
                ko: "홰치기"
            },
            cost: [
                "Colorless",
                "Colorless"
            ],
            damage: 50
        }
    ],
    abilities: [
        {
            name: {
                en: "Stinging Scales",
                fr: "Écailles Urticantes",
                es: "Escamas Irritantes",
                it: "Scaglie Irritanti",
                de: "Stechende Schuppen",
                "pt-br": "Escamas Dolorosas",
                "zh-tw": "滲傷鱗粉",
                ja: "しみるりんぷん",
                ko: "스미는 인분"
            },
            effect: {
                en: "Once during your turn, you may use this Ability. Do 10 damage to each of your opponent's Pokémon that has damage on it.",
                fr: "Une fois pendant votre tour, vous pouvez utiliser ce talent. Infligez 10 dégâts à chaque Pokémon de votre adversaire ayant subi des dégâts.",
                es: "Una vez durante tu turno, puedes usar esta habilidad. Haz 10 puntos de daño a cada uno de los Pokémon de tu rival que ya tenga daño.",
                it: "Una sola volta durante il tuo turno, puoi usare questa abilità. Infliggi 10 danni a ciascuno dei Pokémon danneggiati del tuo avversario.",
                de: "Einmal während deines Zuges kannst du diese Fähigkeit einsetzen. Füge jedem Pokémon deines Gegners, dem bereits Schaden zugefügt wurde, 10 Schadenspunkte zu.",
                "pt-br": "Uma vez durante o seu turno, você poderá usar esta Habilidade. Cause 10 pontos de dano a cada um dos Pokémon do seu oponente que estiver danificado.",
                "zh-tw": "在自己的回合時，可使用1次。對手有受到傷害的所有寶可夢受到10點傷害。",
                ja: "自分の番に1回使える。ダメージを受けている相手のポケモン全員に10ダメージ。",
                ko: "자신의 차례에 1번 사용할 수 있다. 데미지를 받고 있는 상대의 포켓몬 전원에게 10데미지를 준다."
            },
            type: "Ability"
        }
    ],
    description: {
        en: "The wings are covered with dustlike scales. Every time it flaps its wings, it looses highly toxic dust.",
        fr: "Ses ailes sont couvertes d’écailles poudreuses. À chaque battement d’ailes, il laisse tomber de la poudre hautement toxique.",
        es: "Tiene las alas cubiertas de escamas. Cada vez que las bate, esparce un polvillo sumamente venenoso.",
        it: "Le ali sono ricoperte di scaglie. Ogni volta che le batte, viene liberata nell’aria una polvere velenosa.",
        de: "Seine Flügel sind mit staubähnlichen Schuppen überzogen. Mit jedem Flügelschlag verstreut es hochgiftigen Puder.",
        "pt-br": "As suas asas são cobertas por escamas semelhantes a poeira. Toda vez que bate as asas, libera uma poeira altamente tóxica.",
        "zh-tw": "翅膀上附著鱗粉，每次翩翩拍動翅膀，就會散播劇毒的粉末。",
        ja: "翅に りんぷんが ついていてヒラヒラと 羽ばたくたびに猛毒の粉を ばらまく。",
        ko: "날개에 가루가 묻어 있어 팔락팔락 날갯짓을 할 때마다 맹독 가루를 흩뿌린다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/005",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/005",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/005",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/005",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/005",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/005",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/005",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/005",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/005"
    }
};

export default card;
