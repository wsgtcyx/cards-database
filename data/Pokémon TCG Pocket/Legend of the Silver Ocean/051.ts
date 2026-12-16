import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Machoke",
        fr: "Machopeur",
        es: "Machoke",
        it: "Machoke",
        de: "Maschock",
        "pt-br": "Machoke",
        "zh-tw": "豪力",
        ja: "ゴーリキー",
        ko: "근육몬"
    },
    illustrator: "Shin Nagasawa",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 100,
    types: [
        "Fighting"
    ],
    stage: "Stage1",
    retreat: 2,
    weaknesses: [
        {
            type: "Psychic",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Machop",
        fr: "Machoc",
        es: "Machop",
        it: "Machop",
        de: "Machollo",
        "pt-br": "Machop",
        "zh-tw": "腕力",
        ja: "ワンリキー",
        ko: "알통몬"
    },
    attacks: [
        {
            name: {
                en: "Beatdown",
                fr: "Dérouillée",
                es: "Derrumbar",
                it: "Batosta",
                de: "Niederprügler",
                "pt-br": "Abater",
                "zh-tw": "正拳突",
                ja: "せいけんづき",
                ko: "정권찌르기"
            },
            cost: [
                "Fighting",
                "Fighting",
                "Fighting"
            ],
            damage: 70
        }
    ],
    abilities: [],
    description: {
        en: "Its muscular body is so powerful, it must wear a power-save belt to be able to regulate its motions.",
        fr: "Son corps est si puissant qu’il lui faut une ceinture pour maîtriser sa force.",
        es: "Su musculoso cuerpo es tan fuerte que usa un cinto antifuerza para controlar sus movimientos.",
        it: "Il suo corpo muscoloso è così forte che usa una cintura per contenere la sua potenza.",
        de: "Dieses Pokémon ist superstark. Es kann sich nur mit einem kraftregulierenden Gürtel bewegen.",
        "pt-br": "Sua massa muscular é tão poderosa que ele precisa usar um cinto de economia de energia para controlar seus movimentos.",
        "zh-tw": "因為肉體非常強韌，所以戴著力量限制腰帶來控制力量。",
        ja: "すごく 強靭な 肉体なので パワーセーブ ベルトを つけて 強さを 制御している。",
        ko: "엄청나게 강한 육체를 지녔기 때문에 파워 세이브 벨트를 차서 힘을 제어하고 있다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/051",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/051",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/051",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/051",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/051",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/051",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/051",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/051",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/051"
    }
};

export default card;
