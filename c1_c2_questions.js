/* ===== C1–C2 Advanced Bank ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  const grammarDrill = [
    { prompt: "Rarely ___ such a clear explanation.", answer: "have I heard", options: ["have I heard", "I have heard", "I heard have"], why: "Negative adverb at start needs inversion." },
    { prompt: "No one knows where ___.", answer: "the key is", options: ["the key is", "is the key", "does the key"], why: "Embedded questions use statement order." },
    { prompt: "Were it ___ for your help, we would fail.", answer: "not", options: ["not", "no", "none"], why: "Inverted conditional." },
    { prompt: "___ the river rose, the village was evacuated.", answer: "As", options: ["As", "Due", "Despite"], why: "A clause needs a connector." },
    { prompt: "___ in 1903, the flight lasted only seconds.", answer: "Made", options: ["Made", "Making", "It made"], why: "Reduced passive clause." },
    { prompt: "She is not only a researcher but also ___.", answer: "a teacher", options: ["a teacher", "teaches", "teaching well"], why: "Match noun with noun." },
    { prompt: "Venus, ___ is often visible at dawn, is very hot.", answer: "which", options: ["which", "that", "what"], why: "Non-defining clause uses 'which'." },
    { prompt: "The findings were ___ surprising.", answer: "somewhat", options: ["somewhat", "quite a", "some of"], why: "Adverb of degree + adjective." },
    { prompt: "Honey has been valued for its ___ properties.", answer: "medicinal", options: ["medicinal", "medicine", "medically"], why: "Adjective + noun." },
    { prompt: "The report was so ___ that nobody finished it.", answer: "boring", options: ["boring", "bored", "bore"], why: "Report causes the feeling → '-ing'." },
    { prompt: "___ most birds, penguins cannot fly.", answer: "Unlike", options: ["Unlike", "Alike", "Unless"], why: "'Unlike' takes a noun." },
    { prompt: "The new law had a ___ impact on trade.", answer: "profound", options: ["profound", "deep-down", "heavy-set"], why: "'Profound impact' is a natural collocation." },
    { prompt: "The evidence ___ doubt on his story.", answer: "casts", options: ["casts", "throws up", "drops"], why: "'Cast doubt on'." },
    { prompt: "Good teachers are (A) patient, (B) organised, and (C) have (D) creativity.", sub: "Which part is wrong?", answer: "have", options: ["patient", "organised", "have"], why: "Use an adjective: creative." },
    { prompt: "(A) Despite the road (B) was closed, (C) several drivers (D) tried to use it.", sub: "Which part is wrong?", answer: "Despite", options: ["Despite", "was", "several"], why: "Use 'Although' before a clause." },
    { prompt: "Marie Curie, (A) who she (B) won two Nobel Prizes, (C) was born (D) in Warsaw.", sub: "Which part is wrong?", answer: "who she", options: ["who she", "won", "was born"], why: "Remove 'she'." },
    { prompt: "The temple (A) was (B) build (C) more than a thousand years (D) ago.", sub: "Which part is wrong?", answer: "build", options: ["was", "build", "more than"], why: "Use the participle 'built'." },
    { prompt: "Scientists (A) have (B) discover (C) many species (D) in this forest.", sub: "Which part is wrong?", answer: "discover", options: ["have", "discover", "many"], why: "Use 'discovered'." },
    { prompt: "(A) Only after the test (B) the students (C) realised (D) their mistake.", sub: "Which part is wrong?", answer: "the students", options: ["Only after", "the students", "realised"], why: "Use inversion: did the students realise." },
    { prompt: "The museum has (A) a (B) collection of (C) pottery ancient (D) from China.", sub: "Which part is wrong?", answer: "pottery ancient", options: ["a", "collection", "pottery ancient"], why: "Order: ancient pottery." }
  ].map(q => ({ ...q, level: "C1-C2" }));

  const sentenceRescue = [
    { prompt: "Main idea: Sleep supports memory.", sub: "Tap the sentence that does not develop the main idea.", answer: "Beds come in several sizes.", options: ["Beds come in several sizes.", "The brain sorts information at night.", "Tired students recall less."], why: "Bed size is unrelated." },
    { prompt: "Main idea: Vocabulary grows through reading.", sub: "Tap the sentence that does not develop the main idea.", answer: "Some books are printed in Italy.", options: ["Some books are printed in Italy.", "Readers meet words repeatedly.", "Context helps them guess meaning."], why: "The printing place is unrelated." },
    { prompt: "Main idea: Cities should support cycling.", sub: "Tap the sentence that does not develop the main idea.", answer: "My first bicycle was green.", options: ["My first bicycle was green.", "Bikes reduce traffic jams.", "Riding keeps people fit."], why: "A personal memory is not support." },
    { prompt: "Main idea: A gap year builds independence.", sub: "Tap the sentence that does not develop the main idea.", answer: "Some years have 366 days.", options: ["Some years have 366 days.", "Travellers manage their own money.", "They solve problems alone."], why: "Leap years are unrelated." },
    { prompt: "1) For example, some students feel isolated. 2) However, there are drawbacks. 3) Online learning is flexible.", sub: "Choose the most logical order.", answer: "3, 2, 1", options: ["3, 2, 1", "2, 3, 1", "1, 3, 2"], why: "Benefit, turn, example." },
    { prompt: "1) This causes glaciers to melt. 2) Global temperatures are rising. 3) As a result, sea levels increase.", sub: "Choose the most logical order.", answer: "2, 1, 3", options: ["2, 1, 3", "1, 2, 3", "3, 2, 1"], why: "Cause, effect, further effect." },
    { prompt: "1) Finally, they reported the results. 2) First, they asked a question. 3) Next, they collected data.", sub: "Choose the most logical order.", answer: "2, 3, 1", options: ["2, 3, 1", "3, 1, 2", "1, 3, 2"], why: "Research steps in order." }
  ].map(q => ({ ...q, level: "C1-C2" }));

  const formLab = [
    { prompt: "This edition is ___ than the first print.", sub: "Choose the right form.", answer: "clearer", options: ["clearer", "clearest", "clearly"], why: "Comparative adjective before 'than'." },
    { prompt: "That was the ___ answer in the set.", sub: "Choose the right form.", answer: "concisest", options: ["concisest", "conciser", "concisely"], why: "Superlative after 'the'." },
    { prompt: "We have ___ time left before boarding.", sub: "Choose the right form.", answer: "little", options: ["little", "few", "fewer"], why: "'Time' is uncountable." },
    { prompt: "___ applicants met the language cutoff.", sub: "Choose the right form.", answer: "Fewer", options: ["Fewer", "Less", "Little"], why: "'Applicants' is countable plural." },
    { prompt: "Each ___ received a printed handout.", sub: "Choose the right form.", answer: "attendee", options: ["attendee", "attendees", "attending"], why: "'Each' + singular countable noun." },
    { prompt: "Neither ___ was available for the call.", sub: "Choose the right form.", answer: "option", options: ["option", "options", "opting"], why: "'Neither' + singular noun." },
    { prompt: "___ of the two candidates was suitable.", sub: "Choose the right form.", answer: "Neither", options: ["Neither", "Both", "All"], why: "'Neither' refers to two." },
    { prompt: "___ employee must sign the form.", sub: "Choose the right form.", answer: "Every", options: ["Every", "All", "Each of"], why: "'Every' + singular noun." },
    { prompt: "The ___ of the new system will take a month.", sub: "Choose the right form.", answer: "installation", options: ["installation", "install", "installed"], why: "Noun after 'The' before 'of'." },
    { prompt: "Her ___ of the data was thorough.", sub: "Choose the right form.", answer: "analysis", options: ["analysis", "analyse", "analytical"], why: "Possessive + noun slot." },
    { prompt: "The ___ between the two offers is small.", sub: "Choose the right form.", answer: "difference", options: ["difference", "differ", "different"], why: "Noun after 'The' before 'between'." },
    { prompt: "We need a clear ___ of the risks.", sub: "Choose the right form.", answer: "assessment", options: ["assessment", "assess", "assessed"], why: "Article + adjective + noun." },
    { prompt: "The ___ of the building was completed in May.", sub: "Choose the right form.", answer: "construction", options: ["construction", "construct", "constructive"], why: "Subject of 'was completed' must be a noun." },
    { prompt: "His ___ to the team was obvious.", sub: "Choose the right form.", answer: "contribution", options: ["contribution", "contribute", "contributory"], why: "Possessive + noun + 'to'." },
    { prompt: "She might ___ the meeting if she finishes early.", sub: "Choose the right form.", answer: "attend", options: ["attend", "attendance", "attended"], why: "Modal 'might' + base verb." },
    { prompt: "We must ___ the deadline seriously.", sub: "Choose the right form.", answer: "take", options: ["take", "taking", "taken"], why: "Modal 'must' + base verb." },
    { prompt: "They plan to ___ the office next year.", sub: "Choose the right form.", answer: "expand", options: ["expand", "expansion", "expansive"], why: "Infinitive 'to' + base verb." },
    { prompt: "Could you ___ the report by Friday?", sub: "Choose the right form.", answer: "finalise", options: ["finalise", "final", "finally"], why: "Modal 'could' + base verb." },
    { prompt: "He refused to ___ the offer.", sub: "Choose the right form.", answer: "accept", options: ["accept", "acceptance", "acceptable"], why: "Infinitive 'to' + base verb." },
    { prompt: "The team will ___ the results next week.", sub: "Choose the right form.", answer: "publish", options: ["publish", "publication", "public"], why: "Future modal 'will' + base verb." }
  ].map(q => ({ ...q, level: "C1-C2" }));

  const survivalTrip = [
    { prompt: "A client is being unusually demanding on a call. You need to push back politely.", answer: "I want to make sure we get this right, so may I suggest a short pause to check the numbers first?", options: ["I want to make sure we get this right, so may I suggest a short pause to check the numbers first?", "No, that's impossible.", "You are wrong about that."], why: "Hedges the refusal and offers a collaborative next step." },
    { prompt: "You must deliver bad news about a delayed project to a stakeholder.", answer: "Unfortunately, the timeline has slipped by a week; here is what we're doing to recover it.", options: ["Unfortunately, the timeline has slipped by a week; here is what we're doing to recover it.", "The project is late, that's life.", "We have a problem, not my fault."], why: "States the issue and pivots to a corrective action." },
    { prompt: "You disagree with a senior colleague's proposal in a meeting.", answer: "I see the case for that approach, though I wonder whether the cost estimate is optimistic.", options: ["I see the case for that approach, though I wonder whether the cost estimate is optimistic.", "That idea is wrong.", "No one would agree with you."], why: "Acknowledges their view, then frames the objection as a question." },
    { prompt: "A customer is angry about a fee. You want to de-escalate.", answer: "I understand why this is frustrating. Let me look into the charge and see what we can waive.", options: ["I understand why this is frustrating. Let me look into the charge and see what we can waive.", "That's the policy. Nothing I can do.", "Calm down."], why: "Names the emotion, then moves to concrete action." }
  ].map(q => ({ ...q, level: "C1-C2" }));

  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
  D.formLab = (D.formLab || []).concat(formLab);
  D.survivalTrip = (D.survivalTrip || []).concat(survivalTrip);
})();