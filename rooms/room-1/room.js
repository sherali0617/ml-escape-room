registerRoom({
  slot: "room-1",
  status: "ready",
  title: "The Time-Traveler Trap",
  topic: "Leakage: a feature that is not known at prediction time",
  lesson: "M3C5",
  author: "sherali0617",
  code: "NOLEAK",
  fact: "A feature recorded only after the outcome is not known at prediction time, so using it as a model input causes target leakage.",
  factSource: "M3C5_Student_Notes_TheoryPractice.docx (Our question: outcome is not an input hint) & M3C5_TheoryPractice.pptx Slide 11",
  factChecked: true,
  i18n: {
    ru: {
      title: "Ловушка из будущего",
      topic: "Утечка данных (leakage): признак, неизвестный в момент прогноза",
      fact: "Признак, записанный только после наступления исхода, неизвестен в момент прогноза — его использование вызывает утечку целевой переменной (target leakage)."
    },
    uz: {
      title: "Kelajakdan kelgan tuzoq",
      topic: "Data leakage: bashorat paytida mavjud bo‘lmagan belgi",
      fact: "Natija sodir bo‘lgandan keyingina yoziladigan belgi bashorat paytida mavjud bo‘lmaydi, uni modelga kiritish ma’lumot sizib chiqishiga (target leakage) olib keladi."
    }
  }
});
