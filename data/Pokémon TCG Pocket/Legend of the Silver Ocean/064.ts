import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Pawniard",
        fr: "Scalpion",
        es: "Pawniard",
        it: "Pawniard",
        de: "Gladiantri",
        "pt-br": "Pawniard",
        "zh-tw": "駒刀小兵",
        ja: "コマタナ",
        ko: "자망칼"
    },
    illustrator: "HYOGONOSUKE",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 60,
    types: [
        "Darkness"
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
                en: "Cut",
                fr: "Coupe",
                es: "Corte",
                it: "Taglio",
                de: "Zerschneider",
                "pt-br": "Cortar",
                "zh-tw": "居合斬",
                ja: "いあいぎり",
                ko: "풀베기"
            },
            cost: [
                "Darkness"
            ],
            damage: 20
        }
    ],
    abilities: [],
    description: {
        en: "Pawniard will fearlessly challenge even powerful foes. In a pinch, it will cling to opponents and pierce them with the blades all over its body.",
        fr: "Il n’hésite pas à s’attaquer à ses ennemis, même les plus féroces. Il s’accroche à eux et les transperce en utilisant les lames sur son corps.",
        es: "Desafía sin temor a enemigos poderosos. Si es necesario, se aferra al rival y le clava las cuchillas que le recubren el cuerpo.",
        it: "Sfida anche i nemici più potenti senza timore. Se necessario, si aggrappa all’avversario e lo trafigge con le lame che ha sul corpo.",
        de: "Furchtlos stellt es sich selbst starken Gegnern. Im Ernstfall hält es sich an ihnen fest und sticht mit den vielen Klingen an seinem Körper zu.",
        "pt-br": "Pawniard desafia bravamente até oponentes mais poderosos. Num piscar de olhos, aproxima-se de sua vítima e a perfura com as lâminas que cobrem o seu corpo.",
        "zh-tw": "遇上強敵也是不畏挑戰。在緊要關頭時會緊緊抓住對手，以身上的刀刃將其刺穿。",
        ja: "強敵にも 恐れず 挑む。いざとなると 相手に しがみつき体中の 刃で 貫く。",
        ko: "강한 상대에게도 겁먹지 않고 덤빈다. 여차하면 상대에게 달라붙어서 몸에 달린 칼날로 찌른다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/064",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/064",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/064",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/064",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/064",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/064",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/064",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/064",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/064"
    }
};

export default card;
