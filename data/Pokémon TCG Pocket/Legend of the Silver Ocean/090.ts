import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Fennekin",
        fr: "Feunnec",
        es: "Fennekin",
        it: "Fennekin",
        de: "Fynx",
        "pt-br": "Fennekin",
        "zh-tw": "火狐狸",
        ja: "フォッコ",
        ko: "푸호꼬"
    },
    illustrator: "Tika Matsuno",
    rarity: "One Star",
    category: "Pokemon",
    hp: 60,
    types: [
        "Fire"
    ],
    stage: "Basic",
    retreat: 1,
    weaknesses: [
        {
            type: "Water",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Scratch",
                fr: "Griffe",
                es: "Arañazo",
                it: "Graffio",
                de: "Kratzer",
                "pt-br": "Arranhão",
                "zh-tw": "抓",
                ja: "ひっかく",
                ko: "할퀴기"
            },
            cost: [
                "Fire"
            ],
            damage: 20
        }
    ],
    abilities: [],
    description: {
        en: "This Pokémon gets worked up easily. Its body can also overheat, so it uses its ears to dissipate the heat and calm down.",
        fr: "Il a tendance à s’exciter facilement. Comme son corps peut surchauffer, il évacue la chaleur par ses oreilles pour se calmer.",
        es: "Tiende a exaltarse con facilidad. Su temperatura corporal también aumenta en exceso, por lo que expulsa el calor por las orejas para calmarse.",
        it: "Si infervora facilmente e, quando capita, il suo corpo si surriscalda, quindi rilascia calore dalle orecchie per calmarsi.",
        de: "Es regt sich sehr schnell auf. Da dabei auch sein Körper überhitzt, gibt es Wärme über seine Ohren ab, um sich zu beruhigen.",
        "pt-br": "Este Pokémon fica agitado com facilidade e seu corpo pode superaquecer, então usa suas orelhas para dissipar o calor e se acalmar.",
        "zh-tw": "擁有容易亢奮的性情。由於體溫也容易變得過高，因此會從耳朵散熱來冷靜下來。",
        ja: "気持ちが 昂りやすい 性格。体温も 上がり過ぎるので 耳で放熱して 冷静になるのだ。",
        ko: "흥분하기 쉬운 성격이다. 체온도 과하게 오르기 때문에 귀로 열을 내보내 냉정을 유지한다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/090",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/090",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/090",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/090",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/090",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/090",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/090",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/090",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/090"
    }
};

export default card;
