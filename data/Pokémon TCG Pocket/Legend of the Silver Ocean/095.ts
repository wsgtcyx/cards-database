import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Machamp",
        fr: "Mackogneur",
        es: "Machamp",
        it: "Machamp",
        de: "Machomei",
        "pt-br": "Machamp",
        "zh-tw": "怪力",
        ja: "カイリキー",
        ko: "괴력몬"
    },
    illustrator: "Yoichi Takahashi",
    rarity: "One Star",
    category: "Pokemon",
    hp: 150,
    types: [
        "Fighting"
    ],
    stage: "Stage2",
    retreat: 3,
    weaknesses: [
        {
            type: "Psychic",
            value: "+20"
        }
    ],
    evolveFrom: {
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
    attacks: [
        {
            name: {
                en: "Goal-Saving Chop",
                fr: "Interception Musclée",
                es: "Golpe Paradón",
                it: "Salvataggio in Extremis",
                de: "Rettungshieb",
                "pt-br": "Golpe Defensor",
                "zh-tw": "神勇撲救劈",
                ja: "スーパーセーブチョップ",
                ko: "슈퍼세이브촙"
            },
            cost: [
                "Fighting",
                "Fighting",
                "Fighting",
                "Colorless"
            ],
            damage: 100,
            effect: {
                en: "During your opponent's next turn, they can't get any points.",
                fr: "Pendant son prochain tour, votre adversaire ne peut pas obtenir de point.",
                es: "Durante el próximo turno de tu rival, este no puede obtener ningún punto.",
                it: "Durante il suo prossimo turno, il tuo avversario non può ottenere punti.",
                de: "Während des nächsten Zuges deines Gegners kann dieser keine Punkte erhalten.",
                "pt-br": "Durante o próximo turno do seu oponente, ele não poderá receber nenhum ponto.",
                "zh-tw": "在下個對手的回合，對手無法得分。",
                ja: "次の相手の番、相手はポイントをとれない。",
                ko: "상대의 다음 차례에 상대는 포인트를 가져갈 수 없다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "It quickly swings its four arms to rock its opponents with ceaseless punches and chops from all angles.",
        fr: "Il peut bouger ses quatre bras à grande vitesse et frapper du poing ou du tranchant de la main dans toutes les directions sans se fatiguer.",
        es: "Mueve rápidamente sus cuatro brazos para asestar incesantes golpes y puñetazos desde todos los ángulos.",
        it: "Agita velocemente le quattro braccia tempestando gli avversari di pugni e colpi da ogni direzione.",
        de: "Es verwendet seine vier Arme, um seine Gegner unermüdlich mit schnellen Schlägen aus allen Winkeln einzudecken.",
        "pt-br": "Ele balança velozmente seus quatro braços para atingir seus oponentes com socos e pancadas incessantes de todos os ângulos.",
        "zh-tw": "能夠迅速活動４隻手臂，從各種角度毫不停歇地使出拳擊或手刀。",
        ja: "４本の腕を すばやく 動かし あらゆる 角度から 休むことなく パンチや チョップを 叩きこむ。",
        ko: "4개의 팔을 재빠르게 움직여서 모든 각도에서 쉬지 않고 펀치와 당수를 날린다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/095",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/095",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/095",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/095",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/095",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/095",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/095",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/095",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/095"
    }
};

export default card;
