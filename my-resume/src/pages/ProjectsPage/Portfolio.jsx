import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import useCameraTheme from "../../hooks/useCameraTheme";
import useLanguage from "../../hooks/useLanguage";
import LangToggle from "../../components/LangToggle";
import milkcarton_tn from "../../assets/images/milkcarton_tn.png";
import dino_tn from "../../assets/images/dino_tn.png";
import xhotel_tn from "../../assets/images/xhotel_tn.png";
import dino_gif from "../../assets/images/dinocropGIF.gif";

/* ----------------------------------------------------------------------------
   Project content. The strip, the counter and the print panel are all derived
   from this array, so it works with any number of projects.

   Shape: { title, year, file?, exposure?, thumb?, images?: [], padded?,
            body: [{ h, p: para | para[] }], tags?: [], specs?: [[key, value]],
            repo?, live?, info? }   (info: a page with more about the project)
   A para is a string, or { b, t } for a paragraph that starts with a bold
   label (b) followed by the text (t).
   Missing `file` falls back to IMG_0NN.JPG; empty exposure / tags / specs /
   links are left out of the panel.
   With several `images`, the print cycles through them on hover.
   `padded` insets the images from the print's edges (for full-bleed
   screenshots). `extra: { h, file?, images }` adds a second slideshow with
   its own heading below the description.
   `no: { title?, body, specs, extra?: { h } }` holds the Norwegian text; its
   fields replace the English ones when the site is in Norwegian.
---------------------------------------------------------------------------- */
const PROJECTS = [
  {
    title: "Edutopia",
    year: "2026",
    exposure: "f/4 · 1/200 · ISO 160",
    thumb: "/edutopia/01-choose-a-school-framed.webp",
    images: [
      "/edutopia/01-choose-a-school-framed.webp",
      "/edutopia/02-school-overview-framed.webp",
      "/edutopia/03-inspection-framed.webp",
      "/edutopia/04-review-and-submit-framed.webp",
      "/edutopia/05-resource-count-framed.webp",
      "/edutopia/06-request-resources-step1-framed.webp",
      "/edutopia/07-request-resources-step2-framed.webp",
    ],
    padded: true,
    body: [
      {
        h: "ABOUT",
        p: "A DHIS2 app that helps school inspectors run visits, count resources and request what's missing.",
      },
      {
        h: "THE CASE",
        p: [
          "In the fictional country of Edutopia, many schools lack qualified teachers and basics like desks, seats, toilets and textbooks, while others have a surplus. School inspection is meant to spread resources fairly and support head teachers. In practice, inspectors used paper forms or Excel sheets, reports took up to three months, and each visit started from scratch with no link to the last one.",
          "The Ministry of Education wanted a digital tool for inspectors, built on DHIS2, the national education data system. Many inspectors are newly recruited with mixed digital skills, and travel by motorbike on muddy roads. The core requirement was an inspection form with validation and feedback. Each group then picked exactly two extra features.",
        ],
      },
      {
        h: "OUR FEATURES",
        p: [
          "We chose these two because they use the same data and form one flow: count resources, see shortages, act on them.",
          { b: "Resource count:", t: "schools count books, chairs, desks and teachers each year, usually on paper. Inspectors enter the count in the app, compare it with the last census or count, and big changes are shown as percentages." },
          { b: "Resource requests:", t: "when a school is short on books or chairs, the inspector sees resource-per-learner ratios and surplus at nearby schools in the same district, and can request a transfer." },
          "We left out offline mode on purpose. Syncing and data conflicts were too risky to do well in the time, so we made the app robust on unstable networks instead. Forms keep their data if a submit fails, errors offer a retry, and the app fetches only what it needs to save mobile data.",
        ],
      },
      {
        h: "MY ROLE",
        p: "All-rounder in a team of five. I coded features, took part in the design, ran usability tests and led the refactoring.",
      },
      {
        h: "WORKING METHOD",
        p: "Weekly sprints with a kanban board, peer review on every pull request, and a decision log for every change in direction. We tested with users and ran a heuristic evaluation. We used AI tools throughout, but all design and technical decisions were our own.",
      },
      {
        h: "KEY FEATURES",
        p: [
          { b: "Guided visits:", t: "step by step, with progress shown in a side panel." },
          { b: "Last visit vs. today:", t: "previous answers next to today's." },
          { b: "Smart warnings:", t: "flags changes of 50% or more and at least 3 units, so typos like 20 → 200 stand out without nagging about 1 → 2 toilets. It warns but never blocks, since the inspector knows the school." },
          { b: "Required basics:", t: "core questions must be answered, so every visit can be compared with the next." },
          { b: "Made for the field:", t: "big buttons for tablets, built with the DHIS2 design system." },
        ],
      },
      {
        h: "TAKEAWAY: YOU NEVER BUILD ALONE",
        p: [
          "Building on DHIS2 taught me how platform ecosystems work in practice. Through functional partitioning, we owned the presentation and app logic, while DHIS2 owned data access and storage. This gave us valuable ignorance: we didn't need to understand the platform's internals to build on it, so we could focus on the inspector instead of the infrastructure.",
          "We reached the platform through its boundary resources: the Web API, the App Runtime and the UI library. They empowered us, but they also shaped what we could build. When the design system had no yellow tag, we built our own in DHIS2's palette. That solved the problem, but every custom component means own components, own maintenance.",
          "Modularity also had downsides: double work, slower calls, hard limits and dependence on the platform. This reflects the tension between generativity and control. DHIS2 is generative, open for anyone to build apps on. But it keeps control through its data model, such as required fields, option sets and IDs. We could innovate freely only within those rules.",
          "The clearest trade-off came at the end. We could have used the analytics API instead of calculating ratios ourselves, which would move less data and scale beyond one district. But analytics updates nightly, which isn't fresh enough during a visit. We chose fresh data for the inspector over scale.",
          "My biggest lesson is that on a platform, every choice trades what the platform gives you against what it limits. Good work means knowing those boundaries and building the best experience within them.",
        ],
      },
    ],
    tags: ["DHIS2 App Runtime", "DHIS2 UI", "DHIS2 Web API", "Claude"],
    specs: [
      ["ROLE", "All-rounder"],
      ["CONTEXT", "IN5320 – Development in Platform Ecosystems"],
      ["PERIOD", "2026"],
      ["TEAM", "Group 10 · 5 people"],
      ["STATUS", "Completed"],
    ],
    // TODO: add links. Each button only shows once its link is filled in.
    repo: "",
    live: "",
    no: {
      body: [
        {
          h: "OM",
          p: "En DHIS2-app som hjelper skoleinspektører med å gjennomføre besøk, telle ressurser og be om det som mangler.",
        },
        {
          h: "CASEN",
          p: [
            "I det fiktive landet Edutopia mangler mange skoler kvalifiserte lærere og det mest grunnleggende, som pulter, stoler, toaletter og lærebøker, mens andre har overskudd. Skoleinspeksjon skal fordele ressursene rettferdig og støtte rektorene. I praksis brukte inspektørene papirskjemaer eller Excel-ark, rapportene tok opptil tre måneder, og hvert besøk startet på nytt uten kobling til det forrige.",
            "Utdanningsdepartementet ønsket et digitalt verktøy for inspektørene, bygget på DHIS2, landets nasjonale system for utdanningsdata. Mange inspektører er nyansatte med varierende digitale ferdigheter, og reiser på motorsykkel langs gjørmete veier. Kjernekravet var et inspeksjonsskjema med validering og tilbakemelding. Hver gruppe valgte deretter nøyaktig to ekstra funksjoner.",
          ],
        },
        {
          h: "VÅRE FUNKSJONER",
          p: [
            "Vi valgte disse to fordi de bruker de samme dataene og danner én flyt: tell ressursene, se manglene, gjør noe med dem.",
            { b: "Ressurstelling:", t: "skolene teller bøker, stoler, pulter og lærere hvert år, vanligvis på papir. Inspektøren registrerer tellingen i appen, sammenligner den med forrige skoletelling eller telling, og store endringer vises i prosent." },
            { b: "Ressursforespørsler:", t: "når en skole mangler bøker eller stoler, ser inspektøren ressurser per elev og overskudd ved nærliggende skoler i samme distrikt, og kan be om en overføring." },
            "Vi utelot frakoblet modus med vilje. Synkronisering og datakonflikter var for risikabelt å få til godt på den tiden vi hadde, så i stedet gjorde vi appen robust på ustabilt nett. Skjemaer beholder dataene hvis en innsending feiler, feilmeldinger lar deg prøve igjen, og appen henter bare det den trenger for å spare mobildata.",
          ],
        },
        {
          h: "MIN ROLLE",
          p: "Allrounder i et team på fem. Jeg kodet funksjoner, var med på designet, gjennomførte brukertester og ledet refaktoreringen.",
        },
        {
          h: "ARBEIDSMETODE",
          p: "Ukentlige sprinter med kanban-tavle, kodegjennomgang av hver pull request og en beslutningslogg for hver retningsendring. Vi testet med brukere og gjennomførte en heuristisk evaluering. Vi brukte KI-verktøy underveis, men alle design- og tekniske beslutninger var våre egne.",
        },
        {
          h: "NØKKELFUNKSJONER",
          p: [
            { b: "Veiledede besøk:", t: "steg for steg, med fremdriften vist i et sidepanel." },
            { b: "Forrige besøk mot i dag:", t: "tidligere svar ved siden av dagens." },
            { b: "Smarte advarsler:", t: "flagger endringer på 50 % eller mer og minst 3 enheter, slik at skrivefeil som 20 → 200 skiller seg ut uten mas om 1 → 2 toaletter. Appen advarer, men blokkerer aldri, siden inspektøren kjenner skolen." },
            { b: "Påkrevde grunnspørsmål:", t: "kjernespørsmålene må besvares, slik at hvert besøk kan sammenlignes med det neste." },
            { b: "Laget for feltarbeid:", t: "store knapper for nettbrett, bygget med DHIS2s designsystem." },
          ],
        },
        {
          h: "LÆRDOM: DU BYGGER ALDRI ALENE",
          p: [
            "Å bygge på DHIS2 lærte meg hvordan plattformøkosystemer fungerer i praksis. Gjennom funksjonell partisjonering eide vi presentasjonen og applogikken, mens DHIS2 eide datatilgang og lagring. Det ga oss verdifull uvitenhet (valuable ignorance): vi trengte ikke å forstå plattformens indre for å bygge på den, så vi kunne fokusere på inspektøren i stedet for infrastrukturen.",
            "Vi nådde plattformen gjennom grenseressursene (boundary resources): Web API-et, App Runtime og UI-biblioteket. De ga oss muligheter, men de formet også hva vi kunne bygge. Da designsystemet ikke hadde en gul tag, laget vi vår egen i DHIS2s fargepalett. Det løste problemet, men egne komponenter betyr eget vedlikehold.",
            "Modulariteten hadde også ulemper: dobbeltarbeid, tregere kall, harde begrensninger og avhengighet av plattformen. Dette speiler spenningen mellom generativitet og kontroll. DHIS2 er generativ, åpen for at hvem som helst kan bygge apper på den. Men den beholder kontrollen gjennom datamodellen sin, som påkrevde felt, option sets og ID-er. Vi kunne bare innovere fritt innenfor disse reglene.",
            "Den tydeligste avveiningen kom på slutten. Vi kunne ha brukt analytics-API-et i stedet for å regne ut forholdstallene selv, noe som ville flyttet mindre data og skalert utover ett distrikt. Men analytics oppdateres hver natt, og det er ikke ferskt nok under et besøk. Vi valgte ferske data for inspektøren fremfor skalering.",
            "Min største lærdom er at på en plattform veier hvert valg det plattformen gir deg opp mot det den begrenser. Godt arbeid handler om å kjenne disse grensene og bygge den beste opplevelsen innenfor dem.",
          ],
        },
      ],
      specs: [
        ["ROLLE", "Allrounder"],
        ["KONTEKST", "IN5320 – Utvikling i plattformøkosystemer"],
        ["PERIODE", "2026"],
        ["TEAM", "Gruppe 10 · 5 personer"],
        ["STATUS", "Fullført"],
      ],
    },
  },
  {
    title: "SolMate",
    year: "2025",
    exposure: "f/2.8 · 1/60 · ISO 400",
    thumb: "/solmate/solmate-two-phones.webp",
    images: ["/solmate/solmate-two-phones.webp", "/solmate/solmate-flow-phones-only.webp"],
    padded: true,
    body: [
      {
        h: "ABOUT THE PROJECT",
        p: "SolMate was developed as a group project in IN2000 – Software Engineering with Project Work, where the goal was to build a complete application from idea to finished product over a full semester. The project grew out of a real need: interest in solar panels is rising, but it can be hard for homeowners to judge whether such an investment actually pays off for their particular property. We wanted to build a tool that made this assessment more accessible, both for people who already know about solar panels and for those considering them for the first time with no prior knowledge.",
      },
      {
        h: "MY ROLE",
        p: [
          "As the team's designer, I had a broad area of responsibility that spanned the entire process. In the research phase, I helped conduct interviews, surveys and user tests with participants who had varying levels of experience with solar panels, to make sure the solution worked for both beginners and more experienced users.",
          "Based on these insights, I was responsible for UI design, wireframing and prototyping in Figma, as well as developing the app's user flow and design system, giving the whole product a cohesive and consistent visual identity. I was also involved in the front-end implementation itself, which gave me a good understanding of how design decisions worked in practice once they had to be turned into code, and made it easier to design solutions that were realistic to build within the project's timeframe.",
        ],
      },
      {
        h: "WORKING METHOD",
        p: "Throughout the project we worked with agile methods, using Kanban for an ongoing overview of tasks and progress, and Scrum for sprint planning, meetings and evaluation along the way. This gave us a clear structure while still letting us adapt to changes in requirements and priorities. I found that the combination of Kanban and Scrum struck a good balance between flexibility in day-to-day work and predictability across sprints.",
      },
      {
        h: "DATA SOURCES",
        p: "Frost (MET) – weather data (average temperature, cloud cover and snow cover) used to calculate power production and savings. PVGIS – solar irradiance data. HvaKosterStrømmen – real-time electricity prices for Norway's different price areas. Mapbox – maps and address search; addresses are linked to coordinates that are passed on to the other APIs.",
      },
      {
        h: "RESULT",
        p: "The result was SolMate: an app that estimates the potential power production of solar panels based on the user's property, giving them a concrete basis for deciding whether a solar investment is worthwhile. By combining user-centred research with agile project management, we ended up with a solution suited to a wide range of users, not just those with prior knowledge of solar energy. The project gave me valuable experience working in a cross-disciplinary team through an entire product development cycle, from user research and requirements specification to implementation and evaluation.",
      },
    ],
    tags: ["Android Studio", "Kotlin", "Jetpack Compose", "Figma"],
    specs: [
      ["ROLE", "Designer"],
      ["CONTEXT", "IN2000 – Software Engineering with Project Work"],
      ["PERIOD", "2025"],
      ["TEAM", "Group"],
      ["STATUS", "Completed"],
    ],
    no: {
      body: [
        {
          h: "OM PROSJEKTET",
          p: "SolMate ble utviklet som et gruppeprosjekt i IN2000 – Software Engineering med prosjektarbeid, der målet var å bygge en komplett applikasjon fra idé til ferdig produkt i løpet av et helt semester. Prosjektet vokste ut av et reelt behov: interessen for solcellepaneler øker, men det kan være vanskelig for huseiere å vurdere om en slik investering faktisk lønner seg for akkurat deres bolig. Vi ville lage et verktøy som gjorde denne vurderingen mer tilgjengelig, både for dem som allerede kjenner til solcellepaneler og for dem som vurderer det for første gang uten forkunnskaper.",
        },
        {
          h: "MIN ROLLE",
          p: [
            "Som teamets designer hadde jeg et bredt ansvarsområde som strakk seg over hele prosessen. I innsiktsfasen var jeg med på å gjennomføre intervjuer, spørreundersøkelser og brukertester med deltakere som hadde ulik erfaring med solcellepaneler, for å sikre at løsningen fungerte både for nybegynnere og mer erfarne brukere.",
            "Basert på denne innsikten hadde jeg ansvaret for UI-design, wireframing og prototyping i Figma, i tillegg til å utvikle appens brukerflyt og designsystem, som ga hele produktet en helhetlig og konsistent visuell identitet. Jeg var også med på selve frontend-implementasjonen. Det ga meg god forståelse for hvordan designbeslutninger fungerte i praksis når de skulle gjøres om til kode, og gjorde det lettere å designe løsninger som var realistiske å bygge innenfor prosjektets tidsramme.",
          ],
        },
        {
          h: "ARBEIDSMETODE",
          p: "Gjennom hele prosjektet jobbet vi smidig, med Kanban for løpende oversikt over oppgaver og fremdrift, og Scrum for sprintplanlegging, møter og evaluering underveis. Det ga oss en tydelig struktur, samtidig som vi kunne tilpasse oss endringer i krav og prioriteringer. Jeg opplevde at kombinasjonen av Kanban og Scrum ga en god balanse mellom fleksibilitet i hverdagen og forutsigbarhet på tvers av sprintene.",
        },
        {
          h: "DATAKILDER",
          p: "Frost (MET) – værdata (gjennomsnittstemperatur, skydekke og snødekke) brukt til å beregne strømproduksjon og besparelser. PVGIS – data om solinnstråling. HvaKosterStrømmen – sanntids strømpriser for Norges ulike prisområder. Mapbox – kart og adressesøk; adresser kobles til koordinater som sendes videre til de andre API-ene.",
        },
        {
          h: "RESULTAT",
          p: "Resultatet ble SolMate: en app som anslår den mulige strømproduksjonen fra solcellepaneler basert på brukerens bolig, og gir et konkret grunnlag for å avgjøre om en solcelleinvestering lønner seg. Ved å kombinere brukersentrert innsiktsarbeid med smidig prosjektstyring endte vi opp med en løsning tilpasset et bredt spekter av brukere, ikke bare dem med forkunnskaper om solenergi. Prosjektet ga meg verdifull erfaring med å jobbe i et tverrfaglig team gjennom en hel produktutviklingssyklus, fra brukerinnsikt og kravspesifikasjon til implementasjon og evaluering.",
        },
      ],
      specs: [
        ["ROLLE", "Designer"],
        ["KONTEKST", "IN2000 – Software Engineering med prosjektarbeid"],
        ["PERIODE", "2025"],
        ["TEAM", "Gruppe"],
        ["STATUS", "Fullført"],
      ],
    },
  },
  {
    title: "My Website",
    year: "2025/2026",
    exposure: "f/4 · 1/125 · ISO 200",
    thumb: "/ANlogo.png",
    images: [
      "/alliananaz/laptop-front-home.webp",
      "/alliananaz/laptop-angled-resume.webp",
    ],
    padded: true,
    // How the site looked before the redesign, shown below the description.
    extra: {
      h: "THE FIRST VERSION",
      file: "OLD_SITE.JPG",
      images: [
        "/alliananaz/old/laptop-welcome-front.webp",
        "/alliananaz/old/laptop-portfolio-angled-2.webp",
      ],
    },
    body: [
      {
        h: "ABOUT THE PROJECT",
        p: "In summer 2025 I wanted to build my own portfolio website as a personal summer project – my very first on that scale. The goal was twofold: to create a portfolio that reflected who I am, with photography as a running theme, and at the same time to learn React and Tailwind CSS from scratch, tools I had never worked with before. The challenge was both technical (picking up new frameworks with no prior knowledge) and design-related (translating the photography concept into a navigation solution that was more than just decoration).",
      },
      {
        h: "PROCESS",
        p: [
          "I started completely from scratch without using AI, relying on YouTube tutorials and other resources to learn the basics of React and Tailwind CSS as the project went along. In parallel, I worked on turning the photography metaphor into concrete interaction design, and landed on a digital camera as the home page's central navigation element, where the buttons act as “filters” the user picks to explore projects and the CV – just like choosing settings on a real camera.",
          "Once I had a working foundation, I started using AI as a tool to review my code: checking that the solutions were sound and optimal, and improving efficiency further. This also gave me a better understanding of React best practices, since I was learning during development rather than beforehand.",
        ],
      },
      {
        h: "RESULT",
        p: "The result is a personal, cohesive portfolio where the photography theme runs through both the visual style and the interaction design, with the interactive camera as a recognisable and memorable navigation element. The website isn't quite finished yet, and there are still things I want to improve, but I'm proud of it as my first independent summer project.",
      },
    ],
    tags: ["React", "JavaScript", "HTML", "Tailwind CSS", "Claude Design", "Claude Code"],
    specs: [
      ["ROLE", "Design + development"],
      ["CONTEXT", "Personal project"],
      ["PERIOD", "2025/2026"],
      ["TEAM", "Solo"],
      ["STATUS", "Live · in progress"],
    ],
    repo: "https://github.com/Alliananaz/Alliananaz.github.io",
    live: "https://alliananaz.github.io/",
    no: {
      title: "Min nettside",
      extra: { h: "FØRSTE VERSJON" },
      body: [
        {
          h: "OM PROSJEKTET",
          p: "Sommeren 2025 ville jeg lage min egen porteføljenettside som et personlig sommerprosjekt – mitt aller første i den størrelsen. Målet var todelt: å lage en portefølje som gjenspeilet hvem jeg er, med fotografi som gjennomgående tema, og samtidig lære meg React og Tailwind CSS fra bunnen av, verktøy jeg aldri hadde brukt før. Utfordringen var både teknisk (å sette seg inn i nye rammeverk uten forkunnskaper) og designmessig (å gjøre fotokonseptet om til en navigasjonsløsning som var mer enn bare pynt).",
        },
        {
          h: "PROSESS",
          p: [
            "Jeg startet helt fra bunnen av uten bruk av KI, og lærte meg det grunnleggende i React og Tailwind CSS underveis ved hjelp av YouTube-videoer og andre ressurser. Parallelt jobbet jeg med å gjøre fotometaforen om til konkret interaksjonsdesign, og landet på et digitalkamera som det sentrale navigasjonselementet på forsiden, der knappene fungerer som «filtre» brukeren velger for å utforske prosjekter og CV – akkurat som å velge innstillinger på et ekte kamera.",
            "Da jeg hadde et fungerende grunnlag, begynte jeg å bruke KI som et verktøy for å gå gjennom koden min: sjekke at løsningene var gode og optimale, og forbedre effektiviteten ytterligere. Dette ga meg også bedre forståelse av beste praksis i React, siden jeg lærte underveis i utviklingen i stedet for på forhånd.",
          ],
        },
        {
          h: "RESULTAT",
          p: "Resultatet er en personlig og helhetlig portefølje der fototemaet går igjen i både det visuelle uttrykket og interaksjonsdesignet, med det interaktive kameraet som et gjenkjennelig og minneverdig navigasjonselement. Nettsiden er ikke helt ferdig ennå, og det er fortsatt ting jeg vil forbedre, men jeg er stolt av den som mitt første selvstendige sommerprosjekt.",
        },
      ],
      specs: [
        ["ROLLE", "Design + utvikling"],
        ["KONTEKST", "Personlig prosjekt"],
        ["PERIODE", "2025/2026"],
        ["TEAM", "Alene"],
        ["STATUS", "Live · under arbeid"],
      ],
    },
  },
  {
    title: "Milk Carton",
    year: "2024",
    exposure: "f/5.6 · 1/250 · ISO 100",
    thumb: milkcarton_tn,
    images: [
      milkcarton_tn,
      "/milkcarton/arduino-box-cutout.webp",
      "/milkcarton/circuit-diagram.webp",
    ],
    padded: true,
    body: [
      {
        h: "ABOUT THE PROJECT",
        p: "The “Smart Milk Carton” project was developed by my group, Innotink, in the course IN1060 – Use-oriented Design. The course requires students to design a solution with Arduino as a central component, tied to the overarching theme of “interaction without a screen”. Our target group was baristas volunteering at Escape, and we were to work closely with this user group throughout the project for collaboration and mutual learning. The project grew out of an everyday problem at a busy café: only discovering that the milk is empty when you need it, and having to check several cartons by hand to keep track – especially critical when milk is such a central ingredient in coffee and tea.",
      },
      {
        h: "PROCESS",
        p: [
          "We worked in a user-centred, iterative way throughout the project. In the ideation phase we used “stamp sketching” to produce many small sketches in a short time and open up the range of possible interaction mechanisms related to On/Off. Our first concepts were based on simple buttons, but we realised we had to think further, and in the end came back to an idea we had considered earlier.",
          "The solution was to connect LEDs to weight sensors, one sensor per type of milk, so the system could automatically register changes in stock without the user having to do anything. For the form, we chose a milk carton as the design concept – a deliberate choice to get a decorative and unique design that also clearly communicated what the artefact was about. We designed it so the carton had one icon per type of milk, with its name underneath for clarity.",
        ],
      },
      {
        h: "RESULT",
        p: "The result was a working tangible prototype built around Arduino that lets the café's baristas keep track of milk levels for several types of milk at once, through a system of lit icons and a red warning light. By connecting weight sensors to LEDs, we made the “On/Off” concept concrete and intuitive: the icons stay lit as long as there is enough milk left and switch off when it runs out, while the warning light gives a clear secondary signal that a refill is needed. The decorative milk-carton form also meant the artefact fitted naturally into the café setting it was designed for. The project gave me hands-on experience with tangible interaction design through a genuinely user-centred process – from close collaboration with a real user group, through ideation with stamp sketching, to a technical solution grounded in concrete user needs.",
      },
    ],
    tags: ["Arduino Uno", "C++", "Tinkercad", "Figma"],
    specs: [
      ["CONTEXT", "IN1060 – Use-oriented Design"],
      ["PERIOD", "2024"],
      ["TEAM", "Innotink"],
      ["STATUS", "Completed"],
    ],
    info: "https://www.uio.no/studier/emner/matnat/ifi/IN1060/v24/prosjektgrupper/innotink/",
    no: {
      title: "Melkekartong",
      body: [
        {
          h: "OM PROSJEKTET",
          p: "Prosjektet «Smart melkekartong» ble utviklet av gruppen min, Innotink, i emnet IN1060 – Bruksorientert design. Emnet krever at studentene designer en løsning med Arduino som sentral komponent, knyttet til det overordnede temaet «interaksjon uten skjerm». Målgruppen vår var baristaer som jobber frivillig på Escape, og vi skulle samarbeide tett med denne brukergruppen gjennom hele prosjektet for samskaping og gjensidig læring. Prosjektet vokste ut av et hverdagsproblem på en travel kafé: å først oppdage at melken er tom når man trenger den, og å måtte sjekke flere kartonger for hånd for å holde oversikten – spesielt kritisk når melk er en så sentral ingrediens i kaffe og te.",
        },
        {
          h: "PROSESS",
          p: [
            "Vi jobbet brukersentrert og iterativt gjennom hele prosjektet. I idéfasen brukte vi «stamp sketching» for å lage mange små skisser på kort tid og åpne for ulike interaksjonsmekanismer knyttet til Av/På. De første konseptene våre var basert på enkle knapper, men vi innså at vi måtte tenke videre, og endte til slutt opp med å gå tilbake til en idé vi hadde vurdert tidligere.",
            "Løsningen ble å koble LED-lys til vektsensorer, én sensor per melketype, slik at systemet automatisk kunne registrere endringer i beholdningen uten at brukeren måtte gjøre noe. Til formen valgte vi en melkekartong som designkonsept – et bevisst valg for å få et dekorativt og unikt design som også tydelig viste hva artefaktet handlet om. Vi designet kartongen med ett ikon per melketype, med navnet under for tydelighet.",
          ],
        },
        {
          h: "RESULTAT",
          p: "Resultatet ble en fungerende fysisk prototype bygget rundt Arduino som lar baristaene på kafeen holde oversikt over melkenivået for flere melketyper samtidig, gjennom et system av opplyste ikoner og et rødt varsellys. Ved å koble vektsensorer til LED-lys gjorde vi «Av/På»-konseptet konkret og intuitivt: ikonene lyser så lenge det er nok melk igjen og slukkes når den går tom, mens varsellyset gir et tydelig ekstra signal om at det må fylles på. Den dekorative melkekartongformen gjorde også at artefaktet passet naturlig inn i kafémiljøet det var laget for. Prosjektet ga meg praktisk erfaring med fysisk interaksjonsdesign gjennom en ekte brukersentrert prosess – fra tett samarbeid med en reell brukergruppe, via idéutvikling med stamp sketching, til en teknisk løsning forankret i konkrete brukerbehov.",
        },
      ],
      specs: [
        ["KONTEKST", "IN1060 – Bruksorientert design"],
        ["PERIODE", "2024"],
        ["TEAM", "Innotink"],
        ["STATUS", "Fullført"],
      ],
    },
  },
  {
    title: "Dino Game",
    year: "2022",
    exposure: "f/2 · 1/80 · ISO 800",
    thumb: dino_tn,
    images: [dino_tn, dino_gif],
    body: [
      {
        h: "ABOUT THE PROJECT",
        p: "Dino Game is a game I developed as part of an assignment in IT2 at upper secondary school, inspired by Google's iconic dinosaur game.",
      },
      {
        h: "MY ROLE",
        p: "Made solo – coded in Python with Pygame, and programmed in Thonny.",
      },
    ],
    tags: ["Python", "Pygame"],
    specs: [
      ["ROLE", "Development"],
      ["PERIOD", "2022"],
      ["TEAM", "Solo"],
      ["STATUS", "Completed"],
    ],
    no: {
      title: "Dino-spill",
      body: [
        {
          h: "OM PROSJEKTET",
          p: "Dino-spill er et spill jeg utviklet som en del av en oppgave i IT2 på videregående, inspirert av Googles ikoniske dinosaurspill.",
        },
        {
          h: "MIN ROLLE",
          p: "Laget alene – kodet i Python med Pygame og programmert i Thonny.",
        },
      ],
      specs: [
        ["ROLLE", "Utvikling"],
        ["PERIODE", "2022"],
        ["TEAM", "Alene"],
        ["STATUS", "Fullført"],
      ],
    },
  },
  {
    title: "X-Hotel Website",
    year: "2021",
    exposure: "f/3.5 · 1/100 · ISO 320",
    thumb: xhotel_tn,
    images: [xhotel_tn],
    body: [
      {
        h: "ABOUT THE PROJECT",
        p: "X Hotel is a website I developed as an assignment in IT1 at upper secondary school. It is coded in Visual Studio Code with HTML and CSS.",
      },
    ],
    tags: ["HTML", "CSS"],
    specs: [
      ["ROLE", "Design + development"],
      ["PERIOD", "2021"],
      ["TEAM", "Solo"],
      ["STATUS", "Completed"],
    ],
    no: {
      title: "X-Hotel-nettside",
      body: [
        {
          h: "OM PROSJEKTET",
          p: "X Hotel er en nettside jeg utviklet som en oppgave i IT1 på videregående. Den er kodet i Visual Studio Code med HTML og CSS.",
        },
      ],
      specs: [
        ["ROLLE", "Design + utvikling"],
        ["PERIODE", "2021"],
        ["TEAM", "Alene"],
        ["STATUS", "Fullført"],
      ],
    },
  },
];

/* A project in the chosen language: the `no` block's fields replace the
   English ones, and `extra` is merged one level deep so only its heading
   needs translating. */
function localize(project, lang) {
  const o = lang === "no" && project.no;
  if (!o) return project;
  return {
    ...project,
    ...o,
    extra: project.extra && { ...project.extra, ...o.extra },
  };
}

/* Interface text for each language. */
const UI = {
  en: {
    heading: "projects",
    frames: (n) => `${n} frames`,
    home: "◀ HOME",
    light: "☀ LIGHT",
    dark: "☾ DARK",
    toTheme: (dark) => `Switch to ${dark ? "light" : "dark"} mode`,
    browse: "◀ ▶ BROWSE THE ROLL",
    frame: "FRAME",
    project: "Project",
    tools: "TOOLS",
    code: "CODE ↗",
    live: "VIEW LIVE ↗",
    info: "MORE INFO ↗",
    prev: "Previous image",
    next: "Next image",
    roll: (n) => `ROLL 02 · ${n} EXP`,
  },
  no: {
    heading: "prosjekter",
    frames: (n) => `${n} bilder`,
    home: "◀ HJEM",
    light: "☀ LYS",
    dark: "☾ MØRK",
    toTheme: (dark) => `Bytt til ${dark ? "lys" : "mørk"} modus`,
    browse: "◀ ▶ BLA GJENNOM RULLEN",
    frame: "BILDE",
    project: "Prosjekt",
    tools: "VERKTØY",
    code: "KODE ↗",
    live: "SE NETTSIDEN ↗",
    info: "MER INFO ↗",
    prev: "Forrige bilde",
    next: "Neste bilde",
    roll: (n) => `RULL 02 · ${n} BILDER`,
  },
};

const COLS = 6;
const pad = (n) => String(n).padStart(2, "0");

/* Header controls — the same chrome as the CV page. Roomier padding on
   touch-sized screens so each clears the ~44px tap target, tightening from sm
   up where there is a pointer. */
const CTRL =
  "border px-3 py-2 text-[11px] tracking-[.18em] transition-colors " +
  "hover:border-amber/70 hover:text-amber-deep sm:px-2.5 sm:py-[5px]";

/* A run of film sprocket holes, spread across the strip's full length. */
function Sprockets({ count = 26, className = "" }) {
  return (
    <div className={`flex justify-between px-[9px] ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="h-[7px] w-2.5 rounded-[1.5px] bg-sprocket" />
      ))}
    </div>
  );
}

/* Image, or the project title on the empty fill when there is none. */
function Picture({ src, title, fill, alt = "" }) {
  if (src) {
    return <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-contain" />;
  }
  return (
    <span
      className={`absolute inset-0 flex items-center justify-center p-2 text-center text-[10px] tracking-capn text-ink-dim ${fill}`}
    >
      {title}
    </span>
  );
}

/* The print's image. With more than one shot it steps through them while the
   pointer rests on it, crossfading between stacked images, and returns to the
   first shot when the pointer leaves. ◀ / ▶ buttons on the image step through
   the shots by hand (the only way on touch screens). Keyed by project, so switching frames
   always starts on shot 1. */
function Gallery({ images = [], title, padded, file, exposure, labels = UI.en }) {
  const [shot, setShot] = useState(0);
  const [hovering, setHovering] = useState(false);
  const many = images.length > 1;

  // A timeout keyed on the shot, so a manual step also restarts the countdown
  // and the next automatic step never lands right after a click.
  useEffect(() => {
    if (!hovering || !many) return;
    const id = setTimeout(() => setShot((i) => (i + 1) % images.length), 3000);
    return () => clearTimeout(id);
  }, [hovering, many, images.length, shot]);

  const step = (d) => setShot((i) => (i + d + images.length) % images.length);
  const ARROW =
    "absolute top-1/2 z-10 flex h-10 w-6 -translate-y-1/2 cursor-pointer items-center justify-center " +
    "rounded-md border border-white/20 bg-[rgba(31,32,26,.3)] backdrop-blur-sm text-[10px] text-[#f2f0e2] transition-colors " +
    "hover:border-amber hover:text-amber focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none";

  return (
    <>
      <div
        className="relative aspect-video overflow-hidden border border-ink/20 bg-slot"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => {
          setHovering(false);
          setShot(0);
        }}
      >
        {images.length === 0 && <Picture title={title} fill="bg-slot" />}
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={i === shot ? title : ""}
            aria-hidden={i !== shot}
            className={
              "absolute inset-0 h-full w-full object-contain transition-opacity duration-300 motion-reduce:transition-none " +
              (padded ? "p-3 sm:p-5 " : "") +
              (i === shot ? "opacity-100" : "opacity-0")
            }
          />
        ))}
        {many && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={labels.prev}
              className={`${ARROW} left-2`}
            >
              ◀
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={labels.next}
              className={`${ARROW} right-2`}
            >
              ▶
            </button>
          </>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 text-[9px] tracking-[.14em] text-ink-dim">
        <span>
          {file}
          {many && ` · ${shot + 1}/${images.length}`}
        </span>
        {exposure && <span>{exposure}</span>}
      </div>
    </>
  );
}

export default function Portfolio() {
  const [selected, setSelected] = useState(0);
  // Site-wide light/dark choice, shared with the home and CV pages.
  const [dark, toggleTheme] = useCameraTheme();
  // Site-wide language choice (Norwegian by default), shared the same way.
  const [lang, toggleLang] = useLanguage();
  const t = UI[lang];
  const count = PROJECTS.length;
  const project = localize(PROJECTS[selected], lang);

  // ← / → step through the roll and wrap at both ends.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSelected((i) => (i - 1 + count) % count);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSelected((i) => (i + 1) % count);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  // Fill the last row with empty frames so the strip reads as a full roll.
  const blanks = (COLS - (count % COLS)) % COLS;
  // 26 holes per 6 frames, so a longer roll gets proportionally more.
  const holes = Math.round(((count + blanks) * 26) / COLS);

  // On small screens the strip is one sideways-scrolling roll. When the
  // selection moves off-screen (←/→), slide the roll — never the page — so
  // the active frame stays in view. On desktop nothing overflows, so no-op.
  const rollRef = useRef(null);
  const frameRefs = useRef([]);
  useEffect(() => {
    const roll = rollRef.current;
    const frame = frameRefs.current[selected];
    if (!roll || !frame || roll.scrollWidth <= roll.clientWidth) return;
    const left = frame.offsetLeft;
    const right = left + frame.offsetWidth;
    if (left < roll.scrollLeft || right > roll.scrollLeft + roll.clientWidth) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      roll.scrollTo({ left: left - 6, behavior: reduce ? "auto" : "smooth" });
    }
  }, [selected]);
  const file = project.file || `IMG_0${pad(selected + 1)}.JPG`;
  const specs = (project.specs || []).filter(([, v]) => v);

  return (
    <div
      className={
        (dark ? "theme-dark " : "") +
        "flex min-h-dvh justify-center bg-light-table px-4 pt-10 pb-12 font-mono text-ink " +
        "sm:px-6 sm:pt-20 sm:pb-18 lg:pt-28"
      }
    >
      <div className="flex w-[940px] max-w-full flex-col gap-[18px]">
        {/* ---------------- Header ---------------- */}
        <header className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="text-[10px] tracking-[.22em] text-chrome">
              2026
            </span>
            <h1 className="text-2xl leading-tight tracking-[.05em] uppercase sm:text-3xl sm:leading-none">
              {t.heading}
            </h1>
            <p className="text-[12px] tracking-[.06em] text-chrome-dark sm:text-[13px] sm:tracking-[.1em]">
              {t.frames(count)}
            </p>
          </div>

          <nav className="flex shrink-0 flex-wrap items-center gap-2">
            <Link to="/" className={`${CTRL} border-ink/25 bg-paper/60 text-chrome-dark`}>
              {t.home}
            </Link>
            <Link to="/resume" className={`${CTRL} border-ink/25 bg-paper/60 text-chrome-dark`}>
              CV
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={dark}
              aria-label={t.toTheme(dark)}
              className={`${CTRL} border-ink/25 bg-paper/60 text-chrome-dark`}
            >
              {dark ? t.light : t.dark}
            </button>
            <LangToggle
              lang={lang}
              onToggle={toggleLang}
              className={`${CTRL} border-ink/25 bg-paper/60 text-chrome-dark`}
            />
          </nav>
        </header>

        <div className="mt-8 flex flex-col gap-[18px]">

          {/* ---------------- Filmstrip ---------------- */}
          {/* Below sm the roll becomes a single row that scrolls sideways
              (frames at a fixed width, snapping into place); the sprocket rows
              sit inside the scroller so they travel with the frames. */}
          <div className="bg-film shadow-strip-lg">
            <div
              ref={rollRef}
              className="relative max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-1.5 max-sm:overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div className="pt-[9px] pb-2 max-sm:w-max">
                <Sprockets count={holes} className="pb-1.5" />

                <div className="grid grid-cols-6 gap-1 px-1.5 max-sm:flex">
                  {PROJECTS.map((raw, i) => {
                    const p = localize(raw, lang);
                    const active = i === selected;
                    return (
                      <button
                        key={raw.title}
                        ref={(el) => (frameRefs.current[i] = el)}
                        type="button"
                        onClick={() => setSelected(i)}
                        aria-label={`${t.project} ${pad(i + 1)}: ${p.title}`}
                        aria-pressed={active}
                        className={
                          "relative m-0 block aspect-[3/2] cursor-pointer overflow-hidden border-0 bg-frame p-0 " +
                          "max-sm:w-32 max-sm:shrink-0 max-sm:snap-start " +
                          "transition-opacity duration-[250ms] -outline-offset-2 " +
                          "focus-visible:ring-2 focus-visible:ring-sprocket focus-visible:ring-inset " +
                          (active
                            ? "opacity-100 outline-2 outline-amber"
                            : "opacity-[.62] outline-1 outline-[rgba(241,242,234,.18)]")
                        }
                      >
                        <Picture src={p.thumb} title={p.title} fill="bg-frame" />
                        <span className="absolute top-1 left-[5px] text-[9px] tracking-capn text-[#f2f0e2] [text-shadow:0_1px_2px_rgba(0,0,0,.75)]">
                          {pad(i + 1)}
                        </span>
                        <span className="absolute inset-x-0 bottom-0 bg-[rgba(31,32,26,.74)] px-[5px] py-[3px] text-left text-[8px] tracking-[.1em] text-amber">
                          {p.year}
                        </span>
                      </button>
                    );
                  })}
                  {Array.from({ length: blanks }).map((_, i) => (
                    <div
                      key={`blank-${i}`}
                      aria-hidden="true"
                      className="aspect-[3/2] bg-frame opacity-[.62] outline-1 -outline-offset-2 outline-[rgba(241,242,234,.18)] max-sm:w-32 max-sm:shrink-0 max-sm:snap-start"
                    />
                  ))}
                </div>

                <Sprockets count={holes} className="pt-1.5" />
              </div>
            </div>
          </div>

          {/* ---------------- Strip caption ---------------- */}
          <div className="flex items-center justify-between px-1 text-[9px] tracking-cap text-chrome">
            <span>{t.browse}</span>
            <span aria-live="polite">
              {t.frame} {pad(selected + 1)} / {pad(count)}
            </span>
          </div>

          {/* ---------------- Print panel ---------------- */}
          {/* A light paper print on the light table; in dark mode it takes the
              film base colour, so it reads as part of the roll. */}
          <article
            className={
              "flex flex-col gap-[22px] border px-5 pt-5 pb-7 " +
              (dark
                ? "border-ink/10 bg-film shadow-strip-lg"
                : "border-ink/15 bg-paper shadow-print")
            }
          >
            <div className="flex flex-col gap-2">
              <Gallery
                key={selected}
                images={project.images}
                title={project.title}
                padded={project.padded}
                file={file}
                exposure={project.exposure}
                labels={t}
              />
            </div>

            <div className="flex flex-wrap items-start gap-x-9 gap-y-7">
              {/* Description */}
              <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
                <h2 className="text-[20px] leading-[1.15] sm:text-2xl tracking-[.04em] uppercase">
                  {project.title}
                </h2>
                <div className="h-px bg-ink/20" />
                {project.body.map((section) => (
                  <section key={section.h} className="flex flex-col gap-2.5">
                    <h3 className="text-[11px] font-normal tracking-cap text-amber-text">
                      {section.h}
                    </h3>
                    {[].concat(section.p).map((para, i) => (
                      <p key={i} className="m-0 text-sm leading-[1.7] text-ink-body [text-wrap:pretty]">
                        {typeof para === "string" ? (
                          para
                        ) : (
                          <>
                            <strong className="font-bold text-ink">{para.b}</strong> {para.t}
                          </>
                        )}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              {/* EXIF. Beside the text while both columns fit; once they
                  don't, it moves above the text at full width so tools, role
                  and context come first. 826px is where the row stops fitting:
                  420 + 36 gap + 280 = 736px of panel, plus the panel's 42px
                  and the page's 48px of side padding. */}
              <aside
                className={
                  "sticky top-6 flex flex-[0_1_280px] flex-col gap-3.5 border border-ink/15 p-3.5 " +
                  "max-[826px]:static max-[826px]:order-first max-[826px]:basis-full " +
                  (dark ? "bg-sprocket/5" : "bg-paper2")
                }
              >
                <span className="text-[10px] tracking-cap text-ink-dim">{t.tools}</span>

                {project.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-amber-text/40 bg-amber/10 px-2 py-1 text-[10px] tracking-capn text-amber-text"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {specs.length > 0 && (
                  <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-xs leading-snug tracking-[.08em]">
                    {specs.map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="text-ink-dim">{k}</dt>
                        <dd className="m-0 text-ink2">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {(project.repo || project.live || project.info) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener"
                        className="border border-ink/25 bg-paper/60 px-3 py-1.5 text-[10px] tracking-[.16em] text-chrome-dark transition-colors hover:text-amber"
                      >
                        {t.code}
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener"
                        className="border border-amber bg-amber/15 px-3 py-1.5 text-[10px] tracking-[.16em] text-amber-tx transition-colors hover:text-amber"
                      >
                        {t.live}
                      </a>
                    )}
                    {project.info && (
                      <a
                        href={project.info}
                        target="_blank"
                        rel="noopener"
                        className="border border-ink/25 bg-paper/60 px-3 py-1.5 text-[10px] tracking-[.16em] text-chrome-dark transition-colors hover:text-amber"
                      >
                        {t.info}
                      </a>
                    )}
                  </div>
                )}
              </aside>
            </div>

            {/* Optional second slideshow below the description. */}
            {project.extra && (
              <section className="flex flex-col gap-2.5">
                <div className="h-px bg-ink/20" />
                <h3 className="pt-2 text-[11px] font-normal tracking-cap text-amber-text">
                  {project.extra.h}
                </h3>
                {/* Smaller than the main print, so it reads as secondary. */}
                <div className="mx-auto flex w-full max-w-xl flex-col gap-2">
                  <Gallery
                    key={`extra-${selected}`}
                    images={project.extra.images}
                    title={`${project.title}: ${project.extra.h.toLowerCase()}`}
                    padded={project.padded}
                    file={project.extra.file}
                    labels={t}
                  />
                </div>
              </section>
            )}
          </article>
        </div>

        {/* ---------------- Footer ---------------- */}
        <footer className="flex flex-col gap-1 text-[11px] tracking-[.16em] text-chrome-light sm:flex-row sm:justify-between sm:gap-4 sm:text-[12px] sm:tracking-[.22em]">
          <span>DSC-AN14 · {t.roll(count)}</span>
          <span>© {new Date().getFullYear()} Alliana Nazareno</span>
        </footer>
      </div>
    </div>
  );
}
