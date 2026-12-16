import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Morpeko",
        fr: "Morpeko",
        es: "Morpeko",
        it: "Morpeko",
        de: "Morpeko",
        "pt-br": "Morpeko",
        "zh-tw": "莫魯貝可",
        ja: "モルペコ",
        ko: "모르페코"
    },
    illustrator: "Sanosuke Sakuma",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 60,
    types: [
        "Lightning"
    ],
    stage: "Basic",
    retreat: 1,
    weaknesses: [
        {
            type: "Fighting",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Electro Ball",
                fr: "Boule Élek",
                es: "Bola Voltio",
                it: "Energisfera",
                de: "Elektroball",
                "pt-br": "Bola Elétrica",
                "zh-tw": "電球",
                ja: "エレキボール",
                ko: "일렉트릭볼"
            },
            cost: [
                "Lightning"
            ],
            damage: 40
        }
    ],
    abilities: [],
    description: {
        en: "Morpeko eats seeds constantly to keep its hunger at bay. If it's hungry for too long, it grows wild and brutish.",
        fr: "Il mange constamment des graines pour satisfaire son appétit. Quand il est trop affamé, il s’énerve et devient violent.",
        es: "Come semillas continuamente para aplacar el apetito, pero, cuando tiene demasiada hambre, pierde los estribos y se pone hecho una furia.",
        it: "Mangia semi in continuazione per cercare di placare la fame, ma quando ne ha troppa s’innervosisce e diventa una furia.",
        de: "Es frisst immerzu Samen, um seinen Hunger zu stillen. Wird dieser jedoch zu groß, verliert es die Nerven und verfällt in rasende Wut.",
        "pt-br": "Morpeko come sementes o tempo todo para controlar sua fome. Se ficar com fome por muito tempo, fica rebelde e embrutecido.",
        "zh-tw": "總是靠吃種子來抑制飢餓感。但若是餓肚子餓過了頭，就會心煩意亂，變得粗暴。",
        ja: "いつも タネを 食べて 空腹を抑えているが 空腹が 過ぎると心が 荒んで 粗暴になる。",
        ko: "항상 씨앗을 먹으며 배고픔을 억누르고 있으나, 너무 배가 고프면 성격이 거칠고 난폭해진다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/038",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/038",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/038",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/038",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/038",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/038",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/038",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/038",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/038"
    }
};

export default card;
