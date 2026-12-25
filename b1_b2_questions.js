/* ===== B1–B2 Intermediate Bank ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  const grammarDrill = [
    { prompt: "The number of applicants ___ risen sharply.", answer: "has", options: ["has", "have", "are"], why: "'The number of' takes a singular verb." },
    { prompt: "A number of students ___ absent today.", answer: "are", options: ["are", "is", "was"], why: "'A number of' takes a plural verb." },
    { prompt: "She suggested ___ the earlier train.", answer: "taking", options: ["taking", "to take", "take"], why: "'Suggest' + -ing." },
    { prompt: "We decided ___ the meeting.", answer: "to postpone", options: ["to postpone", "postponing", "postpone"], why: "'Decide' + to + verb." },
    { prompt: "If it rains, we ___ inside.", answer: "will stay", options: ["will stay", "would stay", "stayed"], why: "First conditional." },
    { prompt: "The letter ___ yesterday.", answer: "was sent", options: ["was sent", "sent", "has sent"], why: "Passive with finished time." },
    { prompt: "He is the man ___ car was stolen.", answer: "whose", options: ["whose", "who", "which"], why: "'Whose' shows possession." },
    { prompt: "There is ___ information on the website.", answer: "a lot of", options: ["a lot of", "many", "a few"], why: "'Information' is uncountable." },
    { prompt: "I look forward to ___ from you.", answer: "hearing", options: ["hearing", "hear", "heard"], why: "'To' is a preposition here." },
    { prompt: "Neither answer ___ correct.", answer: "is", options: ["is", "are", "were being"], why: "'Neither' + singular noun → singular verb." },
    { prompt: "By the time we arrived, the lecture ___.", answer: "had started", options: ["had started", "has started", "starts"], why: "Past perfect for the earlier event." },
    { prompt: "The bridge ___ since 1990.", answer: "has been used", options: ["has been used", "used", "is using"], why: "Present perfect passive." },
    { prompt: "Not until 1928 ___ discovered.", answer: "was penicillin", options: ["was penicillin", "penicillin was", "penicillin did"], why: "Negative opening needs inversion." },
    { prompt: "If I ___ more time, I would study abroad.", answer: "had", options: ["had", "have", "will have"], why: "Second conditional." },
    { prompt: "He speaks English ___ than his brother.", answer: "more fluently", options: ["more fluently", "fluent", "most fluent"], why: "Comparative adverb." },
    { prompt: "The report ___ by the committee last week.", answer: "was reviewed", options: ["was reviewed", "reviewed", "has reviewed"], why: "Passive past with a finished time." },
    { prompt: "She is used to ___ up early.", answer: "getting", options: ["getting", "get", "got"], why: "'Used to' + -ing." },
    { prompt: "I'd rather you ___ smoke here.", answer: "didn't", options: ["didn't", "don't", "won't"], why: "'Would rather' + past subjunctive." },
    { prompt: "The more you practise, ___ you become.", answer: "the more fluent", options: ["the more fluent", "more fluent", "the most fluent"], why: "'The more…, the more…'." },
    { prompt: "It's high time we ___ a decision.", answer: "made", options: ["made", "make", "will make"], why: "'It's high time' + past simple." }
  ].map(q => ({ ...q, level: "B1-B2" }));

  const tenseLab = [
    { prompt: "By next June, she ___ here for ten years.", answer: "will have worked", options: ["will have worked", "works", "has worked"], tense: "Future perfect", why: "Future perfect with 'by'." },
    { prompt: "She ___ for an hour before the bus came.", answer: "had been waiting", options: ["had been waiting", "has been waiting", "waits"], tense: "Past perfect continuous", why: "Duration before a past point." },
    { prompt: "This time next week I ___ on a beach.", answer: "will be lying", options: ["will be lying", "lay", "have lain"], tense: "Future continuous", why: "In progress at a future time." },
    { prompt: "I ___ when you called.", answer: "was sleeping", options: ["was sleeping", "slept", "sleep"], tense: "Past continuous", why: "In progress when interrupted." },
    { prompt: "The train ___ before we arrived.", answer: "had left", options: ["had left", "has left", "leaves"], tense: "Past perfect", why: "Earlier of two past events." },
    { prompt: "He ___ for two hours and is still going.", answer: "has been studying", options: ["has been studying", "studies", "studied"], tense: "Present perfect continuous", why: "Started earlier and continues." },
    { prompt: "I think it ___ tomorrow.", answer: "will rain", options: ["will rain", "rained", "has rained"], tense: "Future simple", why: "A prediction." },
    { prompt: "By May, I ___ here for a year.", answer: "will have been working", options: ["will have been working", "am working", "have worked"], tense: "Future perfect continuous", why: "Duration up to a future point." }
  ].map(q => ({ ...q, level: "B1-B2" }));

  const sentenceRescue = [
    { prompt: "The road was icy. She drove slowly.", sub: "Pick the most logical way to join the sentences.", answer: "The road was icy, so she drove slowly.", options: ["The road was icy, so she drove slowly.", "The road was icy, but she drove slowly.", "The road was icy unless she drove slowly."], why: "The first idea causes the second." },
    { prompt: "He is rich. He lives simply.", sub: "Pick the most logical way to join the sentences.", answer: "Although he is rich, he lives simply.", options: ["Although he is rich, he lives simply.", "Because he is rich, he lives simply.", "He is rich, so he lives simply."], why: "The two ideas contrast." },
    { prompt: "You study regularly. You will improve.", sub: "Pick the most logical way to join the sentences.", answer: "If you study regularly, you will improve.", options: ["If you study regularly, you will improve.", "Although you study regularly, you will improve.", "Unless you study regularly, you will improve."], why: "The first idea is a condition." },
    { prompt: "The task is difficult. ___, it is rewarding.", sub: "Choose the best linking word.", answer: "However", options: ["However", "Therefore", "For example"], why: "It adds a contrasting point." },
    { prompt: "Water is scarce here. ___, farmers choose their crops carefully.", sub: "Choose the best linking word.", answer: "As a result", options: ["As a result", "In contrast", "Similarly"], why: "It shows an effect." },
    { prompt: "Many animals migrate. Swallows, ___, fly south in autumn.", sub: "Choose the best linking word.", answer: "for instance", options: ["for instance", "however", "otherwise"], why: "Swallows are an example." },
    { prompt: "The city has invested heavily in cycling lanes. ___ , air quality has improved.", sub: "Choose the best linking word.", answer: "Consequently", options: ["Consequently", "Nevertheless", "For example"], why: "Cause and effect." },
    { prompt: "The proposal was rejected. ___ , the team kept working on it.", sub: "Choose the best linking word.", answer: "Nevertheless", options: ["Nevertheless", "Therefore", "For instance"], why: "Contrasting outcome." }
  ].map(q => ({ ...q, level: "B1-B2" }));

  const formLab = [
    { prompt: "The ___ of the proposal took three weeks.", sub: "Choose the right form.", answer: "approval", options: ["approval", "approve", "approved"], why: "Noun needed after 'The' before 'of'." },
    { prompt: "Clear ___ prevents costly misunderstandings.", sub: "Choose the right form.", answer: "communication", options: ["communication", "communicate", "communicative"], why: "Adjective + noun subject." },
    { prompt: "Her ___ to detail stood out in the audit.", sub: "Choose the right form.", answer: "attention", options: ["attention", "attend", "attentive"], why: "Possessive + noun slot." },
    { prompt: "There is growing ___ for hybrid schedules.", sub: "Choose the right form.", answer: "demand", options: ["demand", "demanding", "demanded"], why: "Singular noun after 'growing'." },
    { prompt: "The ___ of solar panels has dropped sharply.", sub: "Choose the right form.", answer: "cost", options: ["cost", "costly", "costing"], why: "Subject of 'has dropped' must be a noun." },
    { prompt: "We noticed a sharp ___ in retention.", sub: "Choose the right form.", answer: "decline", options: ["decline", "declining", "declined"], why: "After 'a sharp' before 'in'." },
    { prompt: "Their ___ was not enough to cover the overrun.", sub: "Choose the right form.", answer: "budget", options: ["budget", "budgetary", "budgeted"], why: "Possessive + noun subject." },
    { prompt: "___ requires both patience and funding.", sub: "Choose the right form.", answer: "Innovation", options: ["Innovation", "Innovate", "Innovative"], why: "Clause subject before verb." },
    { prompt: "The delay was ___ for everyone on the call.", sub: "Choose the right form.", answer: "frustrating", options: ["frustrating", "frustrated", "frustrate"], why: "Delay causes the feeling → '-ing'." },
    { prompt: "The ___ passengers waited in the lounge.", sub: "Choose the right form.", answer: "stranded", options: ["stranded", "stranding", "strand"], why: "Passive participle modifying 'passengers'." },
    { prompt: "We heard a very ___ rumour at lunch.", sub: "Choose the right form.", answer: "disturbing", options: ["disturbing", "disturbed", "disturb"], why: "Describes the quality of the rumour." },
    { prompt: "The ___ draft still needs citations.", sub: "Choose the right form.", answer: "submitted", options: ["submitted", "submitting", "submit"], why: "Participial adjective describing the draft." },
    { prompt: "I was ___ by how fast the queue moved.", sub: "Choose the right form.", answer: "amazed", options: ["amazed", "amazing", "amaze"], why: "Experiencer → '-ed'." },
    { prompt: "Only ___ users can edit the master sheet.", sub: "Choose the right form.", answer: "authorised", options: ["authorised", "authorising", "authorisation"], why: "Passive participle." },
    { prompt: "She insisted on ___ the contract first.", sub: "Choose the right form.", answer: "reviewing", options: ["reviewing", "review", "reviewed"], why: "'On' + gerund." },
    { prompt: "They postponed ___ the office until autumn.", sub: "Choose the right form.", answer: "renovating", options: ["renovating", "renovate", "renovated"], why: "'Postpone' + gerund." },
    { prompt: "He admitted ___ the attachment by mistake.", sub: "Choose the right form.", answer: "omitting", options: ["omitting", "omit", "omitted"], why: "'Admit' + -ing." },
    { prompt: "They are accustomed to ___ early shifts.", sub: "Choose the right form.", answer: "working", options: ["working", "work", "worked"], why: "'Accustomed to' + -ing." },
    { prompt: "Before ___ a claim, check the source.", sub: "Choose the right form.", answer: "citing", options: ["citing", "cite", "cited"], why: "Preposition 'Before' + gerund." },
    { prompt: "We ended up ___ the train instead.", sub: "Choose the right form.", answer: "taking", options: ["taking", "take", "taken"], why: "'End up' + gerund." }
  ].map(q => ({ ...q, level: "B1-B2" }));

  const survivalTrip = [
    { prompt: "You did not hear the clerk. What do you say?", answer: "Sorry, could you say that again, please?", options: ["Sorry, could you say that again, please?", "What? Speak properly.", "Can you again speaking?"], why: "Polite and grammatical." },
    { prompt: "You want to pay by card in a shop.", answer: "Can I pay by card, please?", options: ["Can I pay by card, please?", "Take my card. Now.", "Can I pay with by card?"], why: "'Pay by card' needs one preposition." },
    { prompt: "You are lost and want the station.", answer: "Excuse me, how do I get to the station?", options: ["Excuse me, how do I get to the station?", "You. Station. Where?", "Excuse me, where the station is?"], why: "Use question word order." },
    { prompt: "Someone thanks you for your help.", answer: "You're welcome.", options: ["You're welcome.", "I know.", "You're welcoming."], why: "Usual reply." },
    { prompt: "You need a doctor at your hotel.", answer: "Could you call a doctor, please?", options: ["Could you call a doctor, please?", "Doctor. Fast. Do it.", "Could you calling a doctor?"], why: "Base verb after 'could you'." },
    { prompt: "A colleague offers coffee and you do not want it.", answer: "No, thank you. I'm fine.", options: ["No, thank you. I'm fine.", "No. Go away.", "No, I don't liking."], why: "Short, warm refusal." }
  ].map(q => ({ ...q, level: "B1-B2" }));

  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.tenseLab = (D.tenseLab || []).concat(tenseLab);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
  D.formLab = (D.formLab || []).concat(formLab);
  D.survivalTrip = (D.survivalTrip || []).concat(survivalTrip);
})();