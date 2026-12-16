import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Sandygast",
        fr: "Bacabouh",
        es: "Sandygast",
        it: "Sandygast",
        de: "Sankabuh",
        "pt-br": "Sandygast",
        "zh-tw": "沙丘娃",
        ja: "スナバァ",
        ko: "모래꿍"
    },
    illustrator: "Masakazu Fukuda",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 80,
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
                en: "Hook",
                fr: "Crochet",
                es: "Garfio",
                it: "Uncino",
                de: "Haken",
                "pt-br": "Gancho",
                "zh-tw": "鉤住",
                ja: "ひっかける",
                ko: "걸기"
            },
            cost: [
                "Fighting",
                "Colorless",
                "Colorless"
            ],
            damage: 50
        }
    ],
    abilities: [],
    description: {
        en: "If it loses its shovel, it will stick something else— like a branch—in its head to make do until it finds another shovel.",
        fr: "S’il perd sa pelle, il la remplacera par un autre objet, comme une branche, en attendant d’en trouver une nouvelle.",
        es: "Si pierde su pala, busca otra cosa para clavarse en la cabeza, como una rama, y así salir del paso hasta que encuentre otra pala.",
        it: "Se gli capita di perdere la paletta si infila in testa un ramo o un altro oggetto per distrarsi in attesa di trovarne una nuova.",
        de: "Wenn es seine Schaufel verliert, steckt es etwas anderes in seinen Kopf, zum Beispiel einen Zweig. So lenkt es sich ab, bis es eine neue findet.",
        "pt-br": "Se perder sua pá, colocará qualquer coisa na cabeça, como um graveto, até encontrar outra.",
        "zh-tw": "萬一鏟子弄丟了，就會用樹枝等東西插著代替，好讓牠在找到新鏟子前能分散注意力。",
        ja: "スコップを なくすと 木の枝などを代わりに 挿し 新たな スコップが見つかるまで 気を 紛らわす。",
        ko: "삽을 잃어버리면 나뭇가지 등을 대신 꽂고 다니며 새로운 삽을 찾을 때까지 마음을 달랜다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/058",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/058",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/058",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/058",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/058",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/058",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/058",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/058",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/058"
    }
};

export default card;
