import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Natu",
        fr: "Natu",
        es: "Natu",
        it: "Natu",
        de: "Natu",
        "pt-br": "Natu",
        "zh-tw": "天然雀",
        ja: "ネイティ",
        ko: "네이티"
    },
    illustrator: "ryoma uratsuka",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 60,
    types: [
        "Psychic"
    ],
    stage: "Basic",
    retreat: 1,
    weaknesses: [
        {
            type: "Darkness",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Triple Strike",
                fr: "Triple Frappe",
                es: "Triple Impacto",
                it: "Triplo Colpo",
                de: "Dreifachstoß",
                "pt-br": "Golpe Triplo",
                "zh-tw": "三連撞",
                ja: "さんれんづき",
                ko: "삼연속찌르기"
            },
            cost: [
                "Psychic"
            ],
            damage: "10x",
            effect: {
                en: "Flip 3 coins. This attack does 10 damage for each heads.",
                fr: "Lancez 3 pièces. Cette attaque inflige 10 dégâts pour chaque côté face.",
                es: "Lanza 3 monedas. Este ataque hace 10 puntos de daño por cada cara.",
                it: "Lancia 3 volte una moneta. Questo attacco infligge 10 danni ogni volta che esce testa.",
                de: "Wirf 3 Münzen. Diese Attacke fügt 10 Schadenspunkte pro Kopf zu.",
                "pt-br": "Jogue 3 moedas. Este ataque causa 10 pontos de dano para cada cara.",
                "zh-tw": "擲3次硬幣，造成正面出現的次數×10點傷害。",
                ja: "コインを3回投げ、オモテの数×10ダメージ。",
                ko: "동전을 3번 던져서 앞면이 나온 수 × 10데미지를 준다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "It is extremely good at climbing tree trunks and likes to eat the new sprouts on the trees.",
        fr: "Il est très doué pour grimper aux arbres et ainsi manger les bourgeons dont il raffole.",
        es: "Trepa con gran habilidad por el tronco de los árboles, donde aprovecha para picotear los brotes nuevos.",
        it: "È molto bravo ad arrampicarsi sui tronchi degli alberi per mangiare i germogli appena spuntati.",
        de: "Es ist ein hervorragender Kletterer. Besonders gern steigt es auf Bäume und frisst die jungen Triebe ab.",
        "pt-br": "Natu sabe escalar troncos muito bem e gosta de comer os brotos que crescem nas árvores.",
        "zh-tw": "能夠靈巧地跳上樹幹。喜歡在枝頭上啄食新長出來的嫩芽。",
        ja: "器用に 木の幹を 駆け登る。 枝先に できた 新しい 木の芽を 好んで ついばむ。",
        ko: "능숙하게 나무줄기를 타고 올라간다. 가지 끝에 새로 자란 나무순을 즐겨 먹는다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/042",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/042",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/042",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/042",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/042",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/042",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/042",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/042",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/042"
    }
};

export default card;
