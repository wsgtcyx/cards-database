import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Carvanha",
        fr: "Carvanha",
        es: "Carvanha",
        it: "Carvanha",
        de: "Kanivanha",
        "pt-br": "Carvanha",
        "zh-tw": "利牙魚",
        ja: "キバニア",
        ko: "샤프니아"
    },
    illustrator: "Kyoko Umemoto",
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
                en: "Darkness Fang",
                fr: "Croc Obscur",
                es: "Colmillo de Oscuridad",
                it: "Oscurizanna",
                de: "Fänge der Dunkelheit",
                "pt-br": "Presa Sombria",
                "zh-tw": "暗之牙",
                ja: "やみのキバ",
                ko: "어둠엄니"
            },
            cost: [
                "Darkness",
                "Darkness"
            ],
            damage: 40
        }
    ],
    abilities: [],
    description: {
        en: "It won't attack while it's alone—not even if it spots prey. Instead, it waits for other Carvanha to join it, and then the Pokémon attack as a group.",
        fr: "Il ne s’attaque jamais à une proie tout seul, préférant attendre l’arrivée de ses congénères pour lancer l’assaut.",
        es: "Nunca aborda a su presa en solitario, sino que espera a que lleguen sus semejantes para atacar en grupo.",
        it: "Se è da solo, non assale la preda. Preferisce aspettare i suoi compagni per attaccare in gruppo.",
        de: "Kanivanha jagt Beute nicht im Alleingang, sondern wartet auf seine Artgenossen, um mit ihnen im Schwarm anzugreifen.",
        "pt-br": "Nunca ataca quando está sozinho, nem mesmo ao avistar uma presa. Prefere esperar por outros Carvanha para então atacar em grupo.",
        "zh-tw": "只有１隻時即使發現了獵物也不會發動攻擊。會等到夥伴來之後，再結隊襲擊。",
        ja: "獲物を 見つけても １匹のときは 襲わない。 仲間が 来るのを 待って 集団で 襲いかかる。",
        ko: "먹이를 발견해도 혼자일 때는 공격하지 않는다. 동료가 오는 것을 기다린 다음 집단으로 공격한다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/060",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/060",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/060",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/060",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/060",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/060",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/060",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/060",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/060"
    }
};

export default card;
