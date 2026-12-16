import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Staryu",
        fr: "Stari",
        es: "Staryu",
        it: "Staryu",
        de: "Sterndu",
        "pt-br": "Staryu",
        "zh-tw": "海星星",
        ja: "ヒトデマン",
        ko: "별가사리"
    },
    illustrator: "Sumiyoshi Kizuki",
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
                en: "Spinning Attack",
                fr: "Attaque Tournante",
                es: "Ataque Giratorio",
                it: "Attacco Rotante",
                de: "Rundumangriff",
                "pt-br": "Ataque Giratório",
                "zh-tw": "迴轉攻擊",
                ja: "かいてんアタック",
                ko: "회전어택"
            },
            cost: [
                "Water",
                "Water"
            ],
            damage: 40
        }
    ],
    abilities: [],
    description: {
        en: "If you visit a beach at the end of summer, you'll be able to see groups of Staryu lighting up in a steady rhythm.",
        fr: "Lorsqu’on se rend en bord de mer à la fin de l’été, on peut voir des groupes de Stari clignoter à un rythme régulier.",
        es: "A finales de verano, se pueden ver grupos de Staryu en la orilla de la playa sincronizando el brillo de sus núcleos a ritmo regular.",
        it: "Alla fine dell’estate, sui litorali è possibile osservare gruppi di Staryu che emettono luce a un ritmo regolare.",
        de: "Bei spätsommerlichen Strandbesuchen kann man Gruppen von Sterndu begegnen, deren Kerne in gleichmäßigem Rhythmus aufblinken.",
        "pt-br": "Se for à praia perto do fim do verão, você verá grupos de Staryu iluminados em um ritmo contínuo.",
        "zh-tw": "在夏天快結束時到海邊，就能看見成群的海星星有規律地一閃一閃發光。",
        ja: "夏の終わりの 浜辺に 行くと 規則的な リズムで 光る ヒトデマンの 群れが 見られるよ。",
        ko: "늦여름 해변에 가면 규칙적인 리듬으로 빛나는 별가사리의 무리를 볼 수 있다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/020",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/020",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/020",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/020",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/020",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/020",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/020",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/020",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/020"
    }
};

export default card;
