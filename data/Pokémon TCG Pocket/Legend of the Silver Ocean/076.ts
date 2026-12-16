import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Pidgey",
        fr: "Roucool",
        es: "Pidgey",
        it: "Pidgey",
        de: "Taubsi",
        "pt-br": "Pidgey",
        "zh-tw": "波波",
        ja: "ポッポ",
        ko: "구구"
    },
    illustrator: "Sumiyoshi Kizuki",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 50,
    types: [
        "Colorless"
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
                en: "Quick Attack",
                fr: "Vive-Attaque",
                es: "Ataque Rápido",
                it: "Attacco Rapido",
                de: "Ruckzuckhieb",
                "pt-br": "Ataque Rápido",
                "zh-tw": "電光一閃",
                ja: "でんこうせっか",
                ko: "전광석화"
            },
            cost: [
                "Colorless"
            ],
            damage: "10+",
            effect: {
                en: "Flip a coin. If heads, this attack does 20 more damage.",
                fr: "Lancez une pièce. Si c'est face, cette attaque inflige 20 dégâts de plus.",
                es: "Lanza 1 moneda. Si sale cara, este ataque hace 20 puntos de daño más.",
                it: "Lancia una moneta. Se esce testa, questo attacco infligge 20 danni in più.",
                de: "Wirf 1 Münze. Bei Kopf fügt diese Attacke 20 Schadenspunkte mehr zu.",
                "pt-br": "Jogue uma moeda. Se sair cara, este ataque causará 20 pontos de dano a mais.",
                "zh-tw": "擲1次硬幣若為正面，則增加20點傷害。",
                ja: "コインを1回投げオモテなら、20ダメージ追加。",
                ko: "동전을 1번 던져서 앞면이 나오면 20데미지를 추가한다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "A common sight in forests and woods. It flaps its wings at ground level to kick up blinding sand.",
        fr: "On l’aperçoit souvent dans les forêts. Avec ses ailes, il brasse l’air près du sol pour projeter du sable.",
        es: "Muy común en bosques y selvas. Aletea al nivel del suelo para levantar la gravilla.",
        it: "Molto comune in boschi e foreste, sbatte le ali a livello del suolo per sollevare sabbia accecante.",
        de: "Ein vorwiegend in Wäldern lebendes Pokémon, das zur Verteidigung mit den Flügeln Sand aufwirbelt.",
        "pt-br": "Uma visão comum nas florestas. Ele agita suas asas no chão para levantar uma areia cegante.",
        "zh-tw": "大量分佈在森林或樹叢中。即使是在地上，有時也會用力拍打翅膀潑灑沙子。",
        ja: "森や 林に 多く 分布。 地上でも 激しく はばたいて 砂を かけたりする。",
        ko: "숲이나 수풀에 많이 분포해 있다. 땅에서도 격렬한 날갯짓으로 모래를 뿌리기도 한다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/076",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/076",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/076",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/076",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/076",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/076",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/076",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/076",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/076"
    }
};

export default card;
