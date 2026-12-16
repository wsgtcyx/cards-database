import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Pikachu",
        fr: "Pikachu",
        es: "Pikachu",
        it: "Pikachu",
        de: "Pikachu",
        "pt-br": "Pikachu",
        "zh-tw": "皮卡丘",
        ja: "ピカチュウ",
        ko: "피카츄"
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
                en: "Volt Switch",
                fr: "Change Éclair",
                es: "Voltiocambio",
                it: "Invertivolt",
                de: "Voltwechsel",
                "pt-br": "Troca Elétrica",
                "zh-tw": "伏特替換",
                ja: "ボルトチェンジ",
                ko: "볼트체인지"
            },
            cost: [
                "Lightning"
            ],
            damage: 20,
            effect: {
                en: "Switch this Pokémon with 1 of your Benched {L} Pokémon.",
                fr: "Échangez ce Pokémon avec un de vos Pokémon {L} de Banc.",
                es: "Cambia este Pokémon por 1 de tus Pokémon {L} en Banca.",
                it: "Scambia questo Pokémon con un Pokémon {L} della tua panchina.",
                de: "Tausche dieses Pokémon gegen 1 {L}-Pokémon auf deiner Bank aus.",
                "pt-br": "Troque este Pokémon por 1 dos seus Pokémon {L} no Banco.",
                "zh-tw": "將這隻寶可夢與備戰區的{L}寶可夢互換。",
                ja: "このポケモンをベンチの{L}ポケモンと入れ替える。",
                ko: "이 포켓몬을 벤치의 {L}포켓몬과 교체한다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "When it is angered, it immediately discharges the energy stored in the pouches in its cheeks.",
        fr: "Quand il s’énerve, il libère instantanément l’énergie emmagasinée dans les poches de ses joues.",
        es: "Cuando se enfada, este Pokémon descarga la energía que almacena en el interior de las bolsas de las mejillas.",
        it: "Quando s’arrabbia, libera subito l’energia accumulata nelle sacche sulle guance.",
        de: "Ist es wütend, entlädt sich augenblicklich die Elektrizität, die es in seinen Backentaschen gespeichert hat.",
        "pt-br": "Quando está com raiva, descarrega imediatamente a energia armazenada nas bolsas em suas bochechas.",
        "zh-tw": "雙頰上有儲存電力的囊袋。一旦生氣就會把儲存的電力一口氣釋放出來。",
        ja: "両頬には 電気を 溜めこむ袋がある。 怒ると 溜めこんだ電気を 一気に 放ってくる。",
        ko: "양 볼에는 전기를 저장하는 주머니가 있다. 화가 나면 저장한 전기를 단숨에 방출한다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/029",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/029",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/029",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/029",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/029",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/029",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/029",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/029",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/029"
    }
};

export default card;
