import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Shuckle",
        fr: "Caratroc",
        es: "Shuckle",
        it: "Shuckle",
        de: "Pottrott",
        "pt-br": "Shuckle",
        "zh-tw": "壺壺",
        ja: "ツボツボ",
        ko: "단단지"
    },
    illustrator: "Kurata So",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 80,
    types: [
        "Grass"
    ],
    stage: "Basic",
    retreat: 1,
    weaknesses: [
        {
            type: "Fire",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Double Whip",
                fr: "Double Fouet",
                es: "Doble Latigazo",
                it: "Doppiafrustata",
                de: "Doppelpeitsche",
                "pt-br": "Chicote Duplo",
                "zh-tw": "雙重鞭打",
                ja: "ダブルウィップ",
                ko: "더블휩"
            },
            cost: [
                "Grass"
            ],
            damage: "30x",
            effect: {
                en: "Flip 2 coins. This attack does 30 damage for each heads.",
                fr: "Lancez 2 pièces. Cette attaque inflige 30 dégâts pour chaque côté face.",
                es: "Lanza 2 monedas. Este ataque hace 30 puntos de daño por cada cara.",
                it: "Lancia 2 volte una moneta. Questo attacco infligge 30 danni ogni volta che esce testa.",
                de: "Wirf 2 Münzen. Diese Attacke fügt 30 Schadenspunkte pro Kopf zu.",
                "pt-br": "Jogue 2 moedas. Este ataque causa 30 pontos de dano para cada cara.",
                "zh-tw": "擲2次硬幣，造成正面出現的次數×30點傷害。",
                ja: "コインを2回投げ、オモテの数×30ダメージ。",
                ko: "동전을 2번 던져서 앞면이 나온 수 × 30데미지를 준다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "It stores berries inside its shell. To avoid attacks, it hides beneath rocks and remains completely still.",
        fr: "Il garde des Baies dans sa carapace. Pour éviter de se faire attaquer, il s’immobilise sous un rocher.",
        es: "Almacena bayas dentro de su concha. Para evitar ataques, se esconde inmóvil bajo las rocas.",
        it: "Nel guscio raccoglie delle bacche. Per evitare gli attacchi, si nasconde sotto le rocce e rimane immobile senza fare alcun rumore.",
        de: "Es sammelt Beeren in seiner Schale. Um sich vor Attacken zu schützen, versteckt es sich unter Steinen und verharrt dort regungslos.",
        "pt-br": "Guarda frutos no interior de sua concha. Para evitar ataques, esconde-se atrás de rochas e permanece totalmente imóvel.",
        "zh-tw": "甲殼裡儲存著樹果。為了避免受到襲擊，會一動不動地躲在岩石下面。",
        ja: "甲羅に 木の実を たくわえている。 襲われないように 岩の 下に こもって じっとしている。",
        ko: "껍질 속에 열매가 비축되어 있다. 공격받지 않도록 바위 밑에 틀어박혀 꼼짝하지 않는다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/006",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/006",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/006",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/006",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/006",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/006",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/006",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/006",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/006"
    }
};

export default card;
