// Opdracht 1a
// Log het aantal medewerkers van de sales-afdeling in de console, in het volgende format: "De afdeling Sales heeft [x] medewerkers"

// console.log("De afdeling Sales heeft " + departments.sales.numberOfEmployees + " medewerkers")

// Opdracht 1b
// Log de afdeling-beschrijving van de marketingafdeling in de console, in het volgende format: " Marketing is een leuke afdeling om te werken. [beschrijving]."

// console.log("Marketing is een leuke afdeling om te werken. " + departments.marketing.description + ".")

// Opdracht 1c
// Opdracht 1c: Log het aantal medewerkers van de customer-service-afdeling in de console, in het volgende format: "De afdeling Customer Service heeft [aantal] medewerkers" Let op: er is iets raars aan de hand met deze property!

// console.log("De afdeling Customer Service heeft " + departments["customer-service"].numberOfEmployees + " medewerkers")

// Opdracht 1d
// Log de beschrijving van de functie "Verkoopmanager" in de console, in het volgende format: "Sales is een uitdagende afdeling om te werken als Verkoopmanager. [beschrijving functie Verkoopmanager]"

// console.log("Sales is een uitdagende afdeling om te werken als Verkoopmanager. " + departments.sales.jobs[1].description)

// Opdracht 2a
// Gebruik bovenstaand voorbeeld en pas het zo aan dat de browser jou de volgende vraag stelt: Over welke afdeling wil je meer informatie? Kies uit: [marketing / sales / customer-service]. Het antwoord dat jij invoert, log je uiteraard in de console. Tip: geef jouw input-prompt altijd in kleine letters ("marketing" in plaats van "Marketing" of "MARKETING"), dit voorkomt problemen in het script.

const userInput = prompt("Over welke afdeling wil je meer informatie? Kies uit: [marketing / sales / customer-service]")
console.log(userInput)

// Opdracht 2b
// Tijd voor het echte werk! Op basis van wat de gebruiker invoert ("marketing", "sales" of "customer service") willen wij een beschrijving van die afdeling in de console loggen. Hiervoor typ je natuurlijk niet handmatig de beschrijvingen over! Je spreekt ze aan via het departments-object: hiervoor zul je dus een beslissingsstructuur moeten bouwen. Ongeacht de gekozen afdeling, log je de uitkomst in het volgende format: "Je koos [ingevoerde keuze]. [beschrijving afdeling]"
//

if (userInput === "marketing") {
    console.log("Je koos " + userInput + ". " + departments.marketing.description);
} else if (userInput === "sales") {
    console.log("Je koos " + userInput + ". " + departments.sales.description);
} else if (userInput === "customer-service") {
    console.log("Je koos " + userInput + ". " + departments["customer-service"].description);
}

// Opdracht 2c
// Test of alles werkt door alle mogelijke afdelingen een keertje te voeren en te checken of je de gewenste output krijgt. Maak jouw beslisboom nu extra gebruiksvriendelijk door de melding "Ongeldige keuze. Probeer het opnieuw door de pagina te verversen." in de console te laten zien wanneer de gebruiker een spelfout maakt of iets verkeerds invoert. Tip: je kunt hiervoor console.error() gebruiken in plaats van console.log().

if (userInput === "marketing") {
    console.log("Je koos " + userInput + ". " + departments.marketing.description);
} else if (userInput === "sales") {
    console.log("Je koos " + userInput + ". " + departments.sales.description);
} else if (userInput === "customer-service") {
    console.log("Je koos " + userInput + ". " + departments["customer-service"].description);
} else {
    console.error("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
}

// Opdracht 3a: We gaan er voor nu even vanuit dat de gebruiker de afdeling 'marketing' heeft gekozen. Schrijf een nieuwe prompt die de gebruiker    om het volgende vraagt:
// Je koos marketing. Over welke functie wil je meer weten? Voer een getal tussen 0 en 3 in.
//     0: [functietitel marketing 0],
//     1: [functietitel marketing 1],
//     2: [functietitel marketing 2],
//     3: [functietitel marketing 3]

// const userInputFunction = prompt(
//     "Je koos marketing. Over welke functie wil je meer weten? Voer een getal tussen 0 en 3 in.\n" +
//     "0: " + departments.marketing.jobs[0].title + "\n" +
//     "1: " + departments.marketing.jobs[1].title + "\n" +
//     "2: " + departments.marketing.jobs[2].title + "\n" +
//     "3: " + departments.marketing.jobs[3].title + "\n")
//
// console.log(userInputFunction)

// Opdracht 3b: Op basis van wat de gebruiker invoert (0, 1, 2, of 3) willen wij de beschrijving van de bijbehorende marketing-functie-titel en marketing-functie-beschrijving in de console loggen. Dit doe je in het volgende format:
//"Je koos [titel ingevoerde marketing functie]. Een uitdagende rol! [beschrijving ingevoerde marketing functie]"
// Hiervoor zul je dus een beslissingsstructuur moeten bouwen. Tip: houdt er rekening mee dat ondanks dat de gebruiker een getal invoert, dit vanuit een prompt altijd terugkomt als de string-versie van dat getal. 3 is namelijk iets anders dan "3"

// if (userInputFunction === "0") {
//     console.log("Je koos " + departments.marketing.jobs[0].title + ". Een uitdagende rol!");
// } else if (userInputFunction === "1") {
//     console.log("Je koos " + departments.marketing.jobs[1].title + ". Een uitdagende rol!");
// } else if (userInputFunction === "2") {
//     console.log("Je koos " + departments.marketing.jobs[2].title + ". Een uitdagende rol!");
// } else if (userInputFunction === "3") {
//     console.log("Je koos " + departments.marketing.jobs[3].title + ". Een uitdagende rol!");
// }

// Opdracht 3c: Test of alles werkt door alle mogelijke getallen een keertje te voeren in de prompt en te checken of je de gewenste output krijgt. Maak jouw beslisboom nu extra gebruiksvriendelijk door de melding "Ongeldige keuze. Probeer het opnieuw door de pagina te verversen." in de console te laten zien wanneer de gebruiker iets anders invoert dan 0 - 3.

// if (userInputFunction === "0") {
//     console.log("Je koos " + departments.marketing.jobs[0].title + ". Een uitdagende rol!");
// } else if (userInputFunction === "1") {
//     console.log("Je koos " + departments.marketing.jobs[1].title + ". Een uitdagende rol!");
// } else if (userInputFunction === "2") {
//     console.log("Je koos " + departments.marketing.jobs[2].title + ". Een uitdagende rol!");
// } else if (userInputFunction === "3") {
//     console.log("Je koos " + departments.marketing.jobs[3].title + ". Een uitdagende rol!");
// } else {
//     console.error("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.")
// }

// Opdracht 4a: Zet alle code uit opdracht 2 weer aan. Comment de code uit opdracht 3 uit. Log de afdeling-beschrijving van de ingevoerde afdeling uit de eerste prompt in de console, in het volgende format: "[afdeling-naam] is een leuke afdeling om te werken. Er werken op dit moment [aantal] medewerkers." Tip: gebruik hiervoor de blokhaak notatie. Bekijk hier een voorbeeld van het gebruik van een variabele als object-key.

if (userInput === "marketing" || userInput === "sales" || userInput === "customer-service") {
    console.log(userInput + " is een leuke afdeling om te werken. Er werken op dit moment " + departments[userInput].numberOfEmployees + " medewerkers.");
}

// Opdracht 4b: We gaan de prompt uit opdracht 3 omschrijven. In plaats van overal hardcoded de afdeling 'marketing' te gebruiken, zorg je dat de prompt de informatie toont op basis van ingevoerde afdeling door de gebruiker:

// Je koos [afdeling]. Over welke functie wil je meer weten? Voer een getal tussen 0 en 3 in. [0: [functietitel afdeling x],  1: [functietitel afdeling x],   2: [functietitel afdeling x],  3: [functietitel afdeling x]

if (userInput === "marketing" || userInput === "sales" || userInput === "customer-service") {

    const userInputFunction = prompt(
        "Je koos marketing. Over welke functie wil je meer weten? Voer een getal tussen 0 en 3 in.\n" +
        "0: " + departments[userInput].jobs[0].title + "\n" +
        "1: " + departments[userInput].jobs[1].title + "\n" +
        "2: " + departments[userInput].jobs[2].title + "\n" +
        "3: " + departments[userInput].jobs[3].title + "\n")

    console.log(userInputFunction);

// Opdracht 4c: Doe dit vervolgens ook voor de beslisboom. In plaats van overal hardcoded de afdeling 'marketing' te gebruiken, zorg je dat de afdeling-naam gebruikt wordt die de gebruiker heeft ingevoerd. Dus als de gebruiker eerst 'sales' koos en daarna '2', krijgt de gebruiker informatie over de functie Verkoopmanager te zien.

    if (userInputFunction === "0" || userInputFunction === "1" || userInputFunction === "2" || userInputFunction === "3") {
        console.log("Je koos " + departments[userInput].jobs[userInputFunction].title + ". Een uitdagende rol!");
    } else {
        console.error("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
    }
}