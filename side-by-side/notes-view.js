"use strict";

const studyTabs = document.getElementById("study-tabs");
const studyPanel = document.getElementById("study-panel");
const practicePanel = document.getElementById("practice-panel");
const studyTab = document.getElementById("study-tab");
const practiceTab = document.getElementById("practice-tab");

function setStudyView(study) {
  studyPanel.hidden = !study;
  practicePanel.hidden = study;
  studyTab.setAttribute("aria-pressed", String(study));
  practiceTab.setAttribute("aria-pressed", String(!study));
}

studyTab.addEventListener("click", () => {
  setStudyView(true);
  document.getElementById("study-title").focus();
});
practiceTab.addEventListener("click", () => {
  setStudyView(false);
  document.getElementById("task-title").focus();
});
document.getElementById("start-practice").addEventListener("click", () => practiceTab.click());

function renderStudy(id, hasStarted) {
  const notes = lessonNotes[id];
  studyTabs.hidden = !notes;
  setStudyView(Boolean(notes) && !hasStarted);
  if (!notes) return;

  const concepts = notes.concepts.map(([title, explanation, scratch, python], index) => {
    const section = node("details", "", "study-topic");
    section.open = index === 0;
    section.append(node("summary", title), node("p", explanation));

    const comparison = node("dl", "", "study-comparison");
    comparison.append(node("dt", "Scratch"), node("dd", scratch), node("dt", "Python"), node("dd", python));
    section.append(comparison);
    return section;
  });
  document.getElementById("study-concepts").replaceChildren(...concepts);

  const examples = notes.examples.map(([title, scratch, python, prediction, answer]) => {
    const example = node("details", "", "study-example");
    example.append(node("summary", title), node("p", scratch));
    if (python) {
      const code = node("pre", "");
      code.append(node("code", python));
      example.append(code);
    }

    const reveal = node("details", "", "study-answer");
    reveal.append(node("summary", "揭曉與解析"), node("p", answer));
    example.append(node("p", prediction, "study-predict"), reveal);
    return example;
  });
  document.getElementById("study-examples").replaceChildren(...examples);
}
