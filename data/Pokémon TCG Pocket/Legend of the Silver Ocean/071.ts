import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Mawile",
        fr: "Mysdibule",
        es: "Mawile",
        it: "Mawile",
        de: "Flunkifer",
        "pt-br": "Mawile",
        "zh-tw": "大嘴娃",
        ja: "クチート",
        ko: "입치트"
    },
    illustrator: "sowsow",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 70,
    types: [
        "Metal"
    ],
    stage: "Basic",
    retreat: 1,
    weaknesses: [
        {
            type: "Fire",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Surprise Attack",
                fr: "Attaque Surprise",
                es: "Ataque Sorpresa",
                it: "Attacco a Sorpresa",
                de: "Überraschungsangriff",
                "pt-br": "Ataque Surpresa",
                "zh-tw": "偷襲",
                ja: "ふいをつく",
                ko: "허찌르기"
            },
            cost: [
                "Metal"
            ],
            damage: 60,
            effect: {
                en: "Flip a coin. If tails, this attack does nothing.",
                fr: "Lancez une pièce. Si c'est pile, cette attaque ne fait rien.",
                es: "Lanza 1 moneda. Si sale cruz, este ataque no hace nada.",
                it: "Lancia una moneta. Se esce croce, questo attacco non ha effetto.",
                de: "Wirf 1 Münze. Bei Zahl hat diese Attacke keine Auswirkungen.",
                "pt-br": "Jogue uma moeda. Se sair coroa, este ataque não fará nada.",
                "zh-tw": "擲1次硬幣若為反面，則這個招式失敗。",
                ja: "コインを1回投げウラなら、このワザは失敗。",
                ko: "동전을 1번 던져서 뒷면이 나오면 이 기술은 실패한다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "It uses its docile-looking face to lull foes into complacency, then bites with its huge, relentless jaws.",
        fr: "Trompés par son visage innocent, ses ennemis se font happer par ses énormes mâchoires et ne peuvent plus s’échapper.",
        es: "Con su cara inocente hace que el rival se confíe y, al bajar la guardia, le da un mordisco con sus enormes fauces del que no se puede liberar.",
        it: "Distrae i nemici con la sua faccia innocente, per poi azzannarli con le sue possenti mascelle. Non molla la presa a nessun costo.",
        de: "Mit seinem friedlichen Gesicht wiegt es Gegner in Sicherheit und beißt dann mit seinem riesigen Kiefer zu. Danach gibt es kein Entkommen mehr.",
        "pt-br": "Usa seu rosto dócil para fazer seus inimigos complacentes e então os morde com suas mandíbulas enormes sem dar trégua.",
        "zh-tw": "用溫順的長相讓對手大意，然後用大顎一口咬住對手。咬住後就絕不會鬆口。",
        ja: "おとなしい 顔で 相手を 油断 させてから おおあごで がぶり。 噛みつくと 絶対に 放さない。",
        ko: "얌전한 얼굴로 상대를 방심하게 만들고 큰 턱으로 덥석 문다. 한번 물면 절대로 놓지 않는다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/071",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/071",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/071",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/071",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/071",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/071",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/071",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/071",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/071"
    }
};

export default card;
