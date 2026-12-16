import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Oranguru",
        fr: "Gouroutan",
        es: "Oranguru",
        it: "Oranguru",
        de: "Kommandutan",
        "pt-br": "Oranguru",
        "zh-tw": "智揮猩",
        ja: "ヤレユータン",
        ko: "하랑우탄"
    },
    illustrator: "Toshinao Aoki",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 100,
    types: [
        "Colorless"
    ],
    stage: "Basic",
    retreat: 2,
    weaknesses: [
        {
            type: "Fighting",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Whap Down",
                fr: "Assommer",
                es: "Zurrar",
                it: "Bastonata",
                de: "Verdreschen",
                "pt-br": "Golpe Ligeiro",
                "zh-tw": "擊倒",
                ja: "はりたおす",
                ko: "때려눕히기"
            },
            cost: [
                "Colorless",
                "Colorless"
            ],
            damage: 50
        }
    ],
    abilities: [],
    description: {
        en: "People used to mistake Oranguru for a human when they saw it issue command after command to the other Pokémon of the forest.",
        fr: "On le prenait autrefois pour un être humain, car on le voyait souvent donner des ordres aux Pokémon de la forêt.",
        es: "Por la forma que tiene de dar una orden tras otra a los Pokémon del bosque, en la antigüedad se pensaba que se trataba de un ser humano.",
        it: "Vedendolo dare ordini agli altri Pokémon nella foresta, in passato la gente lo scambiava spesso per un essere umano.",
        de: "Wegen der Art und Weise, wie sie den Pokémon des Waldes ständig Befehle erteilen, hielt man sie vor langer Zeit für Menschen.",
        "pt-br": "As pessoas costumavam confundir Oranguru com um humano quando o viam comandar outros Pokémon da floresta.",
        "zh-tw": "牠對著森林的寶可夢們接二連三下達指示的樣子，讓牠以前被認為是人類。",
        ja: "森の ポケモンたちにつぎつぎと 指示を だす 姿から昔は 人間だと 思われていた。",
        ko: "숲의 포켓몬들에게 계속해서 지시를 내리는 모습 때문에 옛날에는 인간이었던 것으로 여겨지고 있다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/080",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/080",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/080",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/080",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/080",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/080",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/080",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/080",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/080"
    }
};

export default card;
