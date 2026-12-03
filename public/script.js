function chose(n) {
  // Nav
  document.querySelectorAll(".side").forEach((s) => {
    s.style.backgroundColor = "transparent";
  });
  document.getElementById("side" + n).style.backgroundColor = "#dfdfdf";

  // Pages
  document.querySelectorAll(".p").forEach((p) => {
    p.style.display = "none";
  });
  document.getElementById("p" + n).style.display = "block";
}
chose(1);
// https://api.dictionaryapi.dev/api/v2/entries/en/<word>

let find;

const s = document.querySelector(".search");
const word = document.querySelector(".word");
const definition = document.querySelector(".definition");
const pOf = document.querySelector(".partOfSpeech");
const pronounciation = document.querySelector(".pronounciation");
const synonymElement = document.querySelector(".synonym");
const antonymElement = document.querySelector(".antonym");
const DContent = document.querySelector(".dictionaryContent");
const noFound = document.querySelector(".noFound");

async function search() {
  const find = s.value.trim();
  word.textContent = "";
  definition.textContent = "";
  pOf.textContent = "";
  pronounciation.textContent = "";
  synonymElement.textContent = "";
  antonymElement.textContent = "";
  sv = [];
  antonyms = [];

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${find}`,
    );

    if (!response.ok) {
      DContent.style.display = 'none';
      noFound.style.display = 'block';
      return;
    }

    DContent.style.display = 'block';
    noFound.style.display = 'none';
    const data = await response.json();

    data.forEach((w) => {
      word.textContent = w.word;
      pronounciation.textContent = w.phonetic ?? "No pronunciation available";

      w.meanings.forEach((d) => {
        pOf.textContent += d.partOfSpeech + "\n";

        d.definitions.forEach((t) => {
          definition.textContent += t.definition + "\n\n";

          if (t.synonyms) {
            sv.push(...t.synonyms);
          }
          if (t.antonyms) {
            antonyms.push(...t.antonyms);
          }
        });
      });
    });

    const uniqueSynonyms = [...new Set(sv)].filter(Boolean);
    const uniqueAntonyms = [...new Set(antonyms)].filter(Boolean);

    synonymElement.textContent = uniqueSynonyms.length > 0 ? uniqueSynonyms.join(", ") : "Synonyms unavailable";
    antonymElement.textContent = uniqueAntonyms.length > 0 ? uniqueAntonyms.join(", ") : "Antonyms unavailable";
  } catch (error) {
    console.log(error);
  }
}