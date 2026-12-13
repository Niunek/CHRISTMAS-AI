
/* =====================================
   CHRISTMAS AI
   Wersja 0.5
   System indywidualnych podstron JSON
   ===================================== */


/* 1. BAZA OSÓB I ICH ALIASÓW */

const family = [
    {
        id: "beata",
        name: "Beata",
        relation: "Mama",
        aliases: ["mama", "mamy", "mamę", "mamie", "beata", "beato"]
    },
    {
        id: "michal",
        name: "Michał",
        relation: "Tata",
        aliases: ["tata", "taty", "tatę", "tacie", "michal", "michale"]
    },
    {
        id: "jagoda",
        name: "Jagoda",
        relation: "Siostra",
        aliases: ["siostra", "siostry", "siostrę", "jagoda", "jagodo"]
    },
    {
        id: "zosia",
        name: "Zosia",
        relation: "Babcia",
        aliases: ["babcia", "babci", "babcię", "babciu", "zosia", "zosi"]
    },
    {
        id: "natalia",
        name: "Natalia",
        relation: "Ciocia",
        aliases: ["ciocia", "cioci", "ciocię", "ciociu", "natalia", "natalio", "benia", "benię"]
    },
    {
        id: "grandpa",
        name: "Dziadek",
        relation: "Dziadek",
        aliases: ["dziadek", "dziadka", "dziadkowi", "dziadku"]
    },
    {
        id: "uncle",
        name: "Wujek",
        relation: "Wujek",
        aliases: ["wujek", "wujka", "wujkowi", "wujku"]
    }
];


/* 2. ELEMENTY STRONY */

const homePage = document.getElementById("homePage");
const giftPage = document.getElementById("giftPage");

const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");


/* 3. NORMALIZACJA TEKSTU */

function normalize(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ł/g, "l")
        .replace(/[.,!?;:]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}


/* 4. ROZPOZNAWANIE OSOBY */

function recognizePerson(text) {
    const normalizedText = normalize(text);
    const words = normalizedText.split(" ");

    const matches = family.filter(person =>
        person.aliases.some(alias =>
            words.includes(normalize(alias))
        )
    );

    if (matches.length === 0) return null;
    if (matches.length > 1) return "multiple";

    return matches[0];
}


/* 5. WIADOMOŚCI CZATU */

function addMessage(text, type) {
    const message = document.createElement("div");

    message.classList.add("message");
    message.classList.add(
        type === "user" ? "user-message" : "bot-message"
    );

    message.textContent = text;

    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
}


/* 6. PRZYCISK PREZENTU */

function addGiftButton(person) {
    const message = document.createElement("div");
    message.classList.add("message", "bot-message");

    const text = document.createElement("p");
    text.textContent =
        `Przygotowano niespodziankę dla ${person.name}! 🎄`;

    const button = document.createElement("a");
    button.href = `?person=${encodeURIComponent(person.id)}`;
    button.className = "message-button";
    button.textContent = `🎁 Otwórz prezent dla ${person.name}`;

    message.appendChild(text);
    message.appendChild(button);

    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
}


/* 7. ODPOWIEDZI ASYSTENTA */

function getAIResponse(text) {
    const normalizedText = normalize(text);

    if (
        normalizedText.includes("czesc") ||
        normalizedText.includes("hej") ||
        normalizedText.includes("witaj")
    ) {
        return "Hej! 🎅 Miło Cię widzieć! Dla kogo szukasz świątecznej niespodzianki?";
    }

    if (
        normalizedText.includes("pomoc") ||
        normalizedText.includes("jak dziala")
    ) {
        return "Napisz imię lub określenie rodzinne, np. mama, tata, babcia albo wujek. 🎁";
    }

    if (
        normalizedText.includes("dziekuje") ||
        normalizedText.includes("dzieki")
    ) {
        return "Nie ma za co! 🎄 Życzę Ci magicznych Świąt!";
    }

    return null;
}


/* 8. OBSŁUGA CZATU */

if (chatForm && userInput && messages) {

    chatForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const text = userInput.value.trim();

        if (!text) return;

        addMessage(text, "user");
        userInput.value = "";

        const person = recognizePerson(text);

        if (person === "multiple") {
            addMessage(
                "Wspominasz o kilku osobach! Napisz, dla kogo dokładnie szukasz prezentu. 🎄",
                "bot"
            );
            return;
        }

        if (person) {
            addMessage(
                `Ooo! Rozpoznałem! ❤️ ${person.name} to ${person.relation.toLowerCase()}!`,
                "bot"
            );

            addGiftButton(person);
            return;
        }

        const response = getAIResponse(text);

        addMessage(
            response || "Nie udało mi się rozpoznać tej osoby. Spróbuj podać imię lub określenie rodzinne. 🤔",
            "bot"
        );
    });

}


/* 9. TWORZENIE SEKCJI */

function createSection(title, content) {
    const section = document.createElement("section");

    section.className = "personal-section";

    const heading = document.createElement("h2");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = content;

    section.appendChild(heading);
    section.appendChild(paragraph);

    return section;
}


/* 10. SEKCJA Z LISTĄ POWODÓW */

function createReasons(data) {
    const section = document.createElement("section");
    section.className = "personal-section";

    const heading = document.createElement("h2");
    heading.textContent = data.title;

    const list = document.createElement("ul");

    data.items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });

    section.appendChild(heading);
    section.appendChild(list);

    return section;
}


/* 11. QUIZ */

function createQuiz(data) {
    const section = document.createElement("section");
    section.className = "personal-section personal-quiz";

    const heading = document.createElement("h2");
    heading.textContent = data.title;

    const description = document.createElement("p");
    description.textContent = data.description;

    const quizContent = document.createElement("div");
    quizContent.className = "quiz-content";

    const result = document.createElement("p");
    result.className = "quiz-result";

    let score = 0;
    let current = 0;

    function showQuestion() {
        quizContent.innerHTML = "";
        result.textContent = "";

        if (current >= data.questions.length) {
            quizContent.textContent =
                `Twój wynik: ${score}/${data.questions.length}`;

            result.textContent = data.ending;
            return;
        }

        const question = data.questions[current];

        const title = document.createElement("h3");
        title.textContent =
            `${current + 1}. ${question.question}`;

        quizContent.appendChild(title);

        question.answers.forEach((answer, index) => {
            const button = document.createElement("button");

            button.className = "quiz-answer";
            button.textContent = answer;

            button.addEventListener("click", () => {
                if (index === question.correct) {
                    score++;
                    result.textContent = "Brawo! Dobra odpowiedź! 🎉";
                } else {
                    result.textContent = "Tym razem nie! Spróbuj następnego pytania. ❤️";
                }

                current++;

                const nextButton = document.createElement("button");
                nextButton.className = "message-button";
                nextButton.textContent =
                    current < data.questions.length
                        ? "Następne pytanie"
                        : "Zobacz wynik";

                nextButton.addEventListener("click", showQuestion);

                quizContent.appendChild(nextButton);
            });

            quizContent.appendChild(button);
        });
    }

    section.appendChild(heading);
    section.appendChild(description);
    section.appendChild(quizContent);
    section.appendChild(result);

    showQuestion();

    return section;
}


/* 12. UKRYTA NIESPODZIANKA */

function createSurprise(data) {
    const section = document.createElement("section");
    section.className = "personal-section personal-surprise";

    const button = document.createElement("button");
    button.className = "message-button";
    button.textContent = data.button;

    const content = document.createElement("div");
    content.className = "surprise-content hidden";

    const heading = document.createElement("h2");
    heading.textContent = data.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = data.text;

    content.appendChild(heading);
    content.appendChild(paragraph);

    button.addEventListener("click", () => {
        content.classList.toggle("hidden");

        button.textContent =
            content.classList.contains("hidden")
                ? data.button
                : "❤️ Ukryj niespodziankę";
    });

    section.appendChild(button);
    section.appendChild(content);

    return section;
}


/* 13. KOŃCOWA SEKCJA */

function createFinal(data) {
    const section = document.createElement("section");
    section.className = "personal-section personal-final";

    const heading = document.createElement("h2");
    heading.textContent = data.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = data.text;

    const signoff = document.createElement("h3");
    signoff.textContent = data.signoff;

    section.appendChild(heading);
    section.appendChild(paragraph);
    section.appendChild(signoff);

    return section;
}


/* 14. POBIERANIE DANYCH Z JSON */

async function loadPersonData(personId) {
    const response = await fetch(`people/${personId}.json`);

    if (!response.ok) {
        throw new Error("Nie znaleziono pliku osoby.");
    }

    return await response.json();
}


/* 15. WYŚWIETLANIE PODSTRONY */

async function openGiftPage() {
    const params = new URLSearchParams(window.location.search);
    const personId = params.get("person");

    if (!personId) return;

    const person = family.find(item => item.id === personId);

    if (!person) {
        giftPage.textContent = "Nie znaleziono tej osoby.";
        return;
    }

    homePage.classList.add("hidden");
    giftPage.classList.remove("hidden");

    giftPage.innerHTML = "";

    const loading = document.createElement("h2");
    loading.textContent = "Przygotowujemy Twoją niespodziankę... 🎄";

    giftPage.appendChild(loading);

    try {
        const data = await loadPersonData(personId);

        document.title = data.pageTitle;

        giftPage.innerHTML = "";

        const container = document.createElement("div");
        container.className = "personal-page";

        const hero = document.createElement("header");
        hero.className = "personal-hero";

        const heroTitle = document.createElement("h1");
        heroTitle.textContent = data.pageTitle;

        const subtitle = document.createElement("p");
        subtitle.textContent = data.subtitle;

        hero.appendChild(heroTitle);
        hero.appendChild(subtitle);

        container.appendChild(hero);

        container.appendChild(
            createSection("🎄 Kilka słów na początek", data.intro)
        );

        container.appendChild(
            createSection(data.about.title, data.about.text)
        );

        container.appendChild(
            createSection(data.interests.title, data.interests.text)
        );

        container.appendChild(
            createReasons(data.reasons)
        );

        container.appendChild(
            createSection(data.thanks.title, data.thanks.text)
        );

        const wishes = createSection(data.wishes.title, data.wishes.text);

        const signoff = document.createElement("h3");
        signoff.textContent = data.wishes.signoff;
        wishes.appendChild(signoff);

        container.appendChild(wishes);

        container.appendChild(createQuiz(data.quiz));

        container.appendChild(createSurprise(data.surprise));

        container.appendChild(createFinal(data.final));

        giftPage.appendChild(container);

    } catch (error) {
        console.error("Błąd pobierania danych:", error);

        giftPage.innerHTML = "";

        const errorMessage = document.createElement("h2");
        errorMessage.textContent =
            "Nie udało się otworzyć podstrony tej osoby. Sprawdź, czy istnieje jej plik JSON.";

        giftPage.appendChild(errorMessage);
    }
}


/* 16. ANIMOWANY ŚNIEG */

function createSnowflake() {
    const snow = document.getElementById("snow");

    if (!snow) return;

    const flake = document.createElement("div");

    flake.className = "snowflake";
    flake.textContent = "❄";

    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = (Math.random() * 12 + 8) + "px";

    const duration = Math.random() * 5 + 6;

    flake.style.animationDuration = duration + "s";

    snow.appendChild(flake);

    setTimeout(() => flake.remove(), duration * 1000);
}

setInterval(createSnowflake, 300);


/* 17. URUCHOMIENIE */

openGiftPage();
