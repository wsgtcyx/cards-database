import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Barboach",
        fr: "Barloche",
        es: "Barboach",
        it: "Barboach",
        de: "Schmerbe",
        "pt-br": "Barboach",
        "zh-tw": "泥泥鰍",
        ja: "ドジョッチ",
        ko: "미꾸리"
    },
    illustrator: "Scav",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 70,
    types: [
        "Fighting"
    ],
    stage: "Basic",
    retreat: 2,
    weaknesses: [
        {
            type: "Grass",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Slight Intrusion",
                fr: "Légère Intrusion",
                es: "Ligera Intromisión",
                it: "Coinvolgimento",
                de: "Vorwagen",
                "pt-br": "Leve Invasão",
                "zh-tw": "撞一下",
                ja: "ちょっとつっこむ",
                ko: "가벼운돌입"
            },
            cost: [
                "Fighting"
            ],
            damage: 30,
            effect: {
                en: "This Pokémon also does 10 damage to itself.",
                fr: "Ce Pokémon s'inflige aussi 10 dégâts.",
                es: "Este Pokémon también se hace 10 puntos de daño a sí mismo.",
                it: "Questo Pokémon infligge anche 10 danni a se stesso.",
                de: "Dieses Pokémon fügt auch sich selbst 10 Schadenspunkte zu.",
                "pt-br": "Este Pokémon também causa 10 pontos de dano a si mesmo.",
                "zh-tw": "這隻寶可夢也受到10點傷害。",
                ja: "このポケモンにも10ダメージ。",
                ko: "이 포켓몬에게도 10데미지를 준다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "Its two whiskers provide a sensitive radar. Even in muddy waters, it can detect its prey's location.",
        fr: "Il se sert de ses barbillons comme d’un radar ultrasophistiqué. Ils lui permettent de détecter ses proies même dans l’eau boueuse.",
        es: "Sus bigotes son muy sensibles y le sirven de radar. Puede detectar la posición de su presa incluso en el agua turbia de los lodazales.",
        it: "I suoi baffi sono un radar sensibilissimo in grado di individuare la preda persino nelle acque più torbide.",
        de: "Seine zwei Barteln dienen ihm als empfindliches Radarsystem. Selbst in schlammigem Wasser kann es so die Position seiner Beute ausmachen.",
        "pt-br": "Seus dois bigodes fornecem um radar sensível. Pode localizar as suas presas até mesmo em águas lamacentas.",
        "zh-tw": "２根鬍子是靈敏的雷達。即使在因為泥濘而渾濁的水中，也能偵查到獵物的位置。",
        ja: "２本のヒゲは 敏感なレーダー。泥で 濁った 水の 中でも獲物の 位置を 察知するぞ。",
        ko: "2개의 수염은 민감한 레이더이다. 진흙으로 탁해진 물속에서도 먹이의 위치를 감지한다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/053",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/053",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/053",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/053",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/053",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/053",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/053",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/053",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/053"
    }
};

export default card;
