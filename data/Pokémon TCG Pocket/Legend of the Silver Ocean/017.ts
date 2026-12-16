import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Horsea",
        fr: "Hypotrempe",
        es: "Horsea",
        it: "Horsea",
        de: "Seeper",
        "pt-br": "Horsea",
        "zh-tw": "墨海馬",
        ja: "タッツー",
        ko: "쏘드라"
    },
    illustrator: "Yuriko Akase",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 60,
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
                en: "Razor Fin",
                fr: "Aileron-Rasoir",
                es: "Aleta Afilada",
                it: "Pinnalama",
                de: "Rasierflosse",
                "pt-br": "Barbatana Cortante",
                "zh-tw": "鰭快刀",
                ja: "ひれカッター",
                ko: "지느러미 커터"
            },
            cost: [
                "Water"
            ],
            damage: 20
        }
    ],
    abilities: [],
    description: {
        en: "If attacked—even by a large enemy—Horsea effortlessly swims to safety by utilizing its well-developed dorsal fin.",
        fr: "S’il est attaqué par des adversaires de grande taille, il s’enfuit en nageant agilement grâce à sa nageoire dorsale développée.",
        es: "Si es atacado por un enemigo, por muy grande que sea, nada veloz a un lugar seguro gracias a su fornida aleta dorsal.",
        it: "Anche se viene attaccato da un nemico di grandi dimensioni, si mette facilmente in salvo nuotando agilmente con la pinna dorsale ben sviluppata.",
        de: "Auch bei Angriffen durch größere Gegner kann es mühelos davonschwimmen, indem es seine gut ausgebildete Rückenflosse einsetzt.",
        "pt-br": "Quando é atacado, mesmo por oponentes enormes, Horsea consegue se salvar facilmente ao nadar usando sua robusta barbatana dorsal.",
        "zh-tw": "即使被體型大的對手襲擊，也能操控發達的背鰭，在水中自由自在地逃跑。",
        ja: "大きな 相手に 襲われても発達した 背びれを 操り水中を 自由に 逃げる。",
        ko: "커다란 상대에게 습격당해도 발달한 등지느러미를 사용해 수중에서 자유롭게 도망친다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/017",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/017",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/017",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/017",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/017",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/017",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/017",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/017",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/017"
    }
};

export default card;
