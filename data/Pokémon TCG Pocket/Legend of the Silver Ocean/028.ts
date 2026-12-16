import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Toxapex",
        fr: "Prédastérie",
        es: "Toxapex",
        it: "Toxapex",
        de: "Aggrostella",
        "pt-br": "Toxapex",
        "zh-tw": "超壞星",
        ja: "ドヒドイデ",
        ko: "더시마사리"
    },
    illustrator: "Masakazu Fukuda",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 110,
    types: [
        "Water"
    ],
    stage: "Stage1",
    retreat: 3,
    weaknesses: [
        {
            type: "Lightning",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Mareanie",
        fr: "Vorastérie",
        es: "Mareanie",
        it: "Mareanie",
        de: "Garstella",
        "pt-br": "Mareanie",
        "zh-tw": "好壞星",
        ja: "ヒドイデ",
        ko: "시마사리"
    },
    attacks: [
        {
            name: {
                en: "Pin Missile",
                fr: "Dard-Nuée",
                es: "Pin Misil",
                it: "Missilspillo",
                de: "Nadelrakete",
                "pt-br": "Míssil de Espinhos",
                "zh-tw": "飛彈針",
                ja: "ミサイルばり",
                ko: "바늘미사일"
            },
            cost: [
                "Water",
                "Water"
            ],
            damage: "40x",
            effect: {
                en: "Flip 4 coins. This attack does 40 damage for each heads.",
                fr: "Lancez 4 pièces. Cette attaque inflige 40 dégâts pour chaque côté face.",
                es: "Lanza 4 monedas. Este ataque hace 40 puntos de daño por cada cara.",
                it: "Lancia 4 volte una moneta. Questo attacco infligge 40 danni ogni volta che esce testa.",
                de: "Wirf 4 Münzen. Diese Attacke fügt 40 Schadenspunkte pro Kopf zu.",
                "pt-br": "Jogue 4 moedas. Este ataque causa 40 pontos de dano para cada cara.",
                "zh-tw": "擲4次硬幣，造成正面出現的次數×40點傷害。",
                ja: "コインを4回投げ、オモテの数×40ダメージ。",
                ko: "동전을 4번 던져서 앞면이 나온 수 × 40데미지를 준다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "This Pokémon lives within a dome made by its own legs. Toxapex monitors its surroundings by sensing the flow of the tide through its spikes.",
        fr: "Il vit sous le dôme formé par ses pattes. Ses pointes lui permettent d’analyser les courants marins et ainsi de surveiller les alentours.",
        es: "Vive dentro de la cúpula que forma con las extremidades. Usa sus pinchos para sentir el flujo de las mareas y analizar sus alrededores.",
        it: "Vive in una cupola creata coi suoi stessi tentacoli. Usa gli artigli per scandagliare i dintorni e percepire i movimenti della marea.",
        de: "Seine Beine bilden eine Kuppel, in der es lebt. Mit seinen Hörnern erkennt es den Strom der Gezeiten und erkundet seine Umgebung.",
        "pt-br": "Este Pokémon vive em uma cúpula que forma com suas pernas. Toxapex monitora os arredores ao sentir o fluxo da maré por meio dos seus espinhos.",
        "zh-tw": "會把自己的腳搭起的圓頂當成住處。能夠用角偵測海流來探查四周的狀況。",
        ja: "自分の 脚で 作った ドームが棲み処。 潮の 流れを ツノで察知して 周囲を 探る。",
        ko: "자신의 다리로 만든 돔이 보금자리다. 조류를 뿔로 감지해서 주위를 살핀다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/028",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/028",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/028",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/028",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/028",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/028",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/028",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/028",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/028"
    }
};

export default card;
