import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Relicanth",
        fr: "Relicanth",
        es: "Relicanth",
        it: "Relicanth",
        de: "Relicanth",
        "pt-br": "Relicanth",
        "zh-tw": "古空棘魚",
        ja: "ジーランス",
        ko: "시라칸"
    },
    illustrator: "Taiga Kasai",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 90,
    types: [
        "Fighting"
    ],
    stage: "Basic",
    retreat: 1,
    weaknesses: [
        {
            type: "Grass",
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
                "Colorless",
                "Colorless",
                "Colorless"
            ],
            damage: 50,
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
        en: "Rock-hard scales and oil-filled swim bladders allow this Pokémon to survive the intense water pressure of the deep sea.",
        fr: "Il peut supporter la pression des profondeurs grâce à ses écailles aussi solides que le roc et à ses vessies natatoires remplies de graisse.",
        es: "Es capaz de soportar la alta presión del fondo marino gracias a sus escamas, duras como rocas, y a sus vejigas natatorias llenas de grasa.",
        it: "Riesce a sopportare la pressione degli abissi marini grazie alle sue scaglie dure come la roccia e alle vesciche natatorie piene di grasso.",
        de: "Dank seiner steinharten Schuppen und mit Fett gefüllten Schwimmblasen kann es dem Wasserdruck der Tiefsee standhalten.",
        "pt-br": "Escamas rígidas e uma bexiga natatória cheia de óleo permitem que este Pokémon sobreviva na pressão intensa do fundo do mar.",
        "zh-tw": "如岩石般堅硬的鱗片以及裝滿了油脂的鰾囊，讓牠能承受深海的水壓。",
        ja: "岩のように 硬い ウロコと 脂の 詰まった 浮袋で 深海の 水圧に 耐える。",
        ko: "바위처럼 단단한 비늘과 기름으로 가득 찬 부레로 심해의 수압을 견딘다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/057",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/057",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/057",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/057",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/057",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/057",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/057",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/057",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/057"
    }
};

export default card;
