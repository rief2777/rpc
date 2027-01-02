
/* ===== C1–C2 Advanced Bank ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  const grammarDrill = [
    {
      prompt: "Rarely ___ such a compelling argument in a public debate.",
      answer: "have I heard",
      options: ["have I heard", "I have heard", "did I have heard"],
      why: "When a negative or restrictive adverb such as 'rarely' begins a clause, subject–auxiliary inversion is normally required. The auxiliary comes before the subject: 'Rarely have I heard...' This formal structure adds emphasis."
    },
    {
      prompt: "No one knows where ___.",
      answer: "the key is",
      options: ["the key is", "is the key", "does the key"],
      why: "An embedded question uses statement word order, not the inversion used in a direct question. Compare: 'Where is the key?' and 'No one knows where the key is.'"
    },
    {
      prompt: "Were it ___ for your intervention, the negotiations would have collapsed.",
      answer: "not",
      options: ["not", "no", "none"],
      why: "'Were it not for' is a formal inverted conditional meaning 'if it were not for'. It describes a situation in which someone's intervention prevents a negative outcome."
    },
    {
      prompt: "___ the river was rising rapidly, residents were advised to leave the area.",
      answer: "As",
      options: ["As", "Despite", "Due"],
      why: "'As' can introduce a finite clause expressing a reason: 'As the river was rising rapidly...' 'Despite' needs a noun phrase or gerund, while 'due' normally appears in the expression 'due to'."
    },
    {
      prompt: "The first powered flight, ___ in 1903, lasted only seconds.",
      answer: "made",
      options: ["made", "making", "was made"],
      why: "'Made in 1903' is a reduced passive relative clause describing the flight. Its full form is 'which was made in 1903'. The reduced form avoids repeating the subject and auxiliary."
    },
    {
      prompt: "The committee not only rejected the proposal but also ___ its underlying assumptions.",
      answer: "challenged",
      options: ["challenged", "challenging", "to challenge"],
      why: "The paired structure 'not only ... but also' connects parallel grammatical elements. Here, both parts contain past-tense verbs: 'rejected' and 'challenged'."
    },
    {
      prompt: "The findings, ___ were published last month, have attracted considerable attention.",
      answer: "which",
      options: ["which", "that", "what"],
      why: "The commas show that this is a non-defining relative clause, which adds information rather than identifying which findings are meant. 'Which' refers to things in this construction; 'that' is not normally used in non-defining relative clauses."
    },
    {
      prompt: "The evidence was ___ inconclusive to justify a firm conclusion.",
      answer: "too",
      options: ["too", "so", "such"],
      why: "'Too + adjective + to-infinitive' expresses an excessive degree that prevents or makes an action inappropriate. The evidence was excessively inconclusive, so it could not justify a firm conclusion."
    },
    {
      prompt: "The policy was introduced with the ___ of reducing administrative costs.",
      answer: "intention",
      options: ["intention", "intend", "intentional"],
      why: "'Intention' is the noun required after 'the'. 'With the intention of' is a standard expression followed by a noun or gerund: 'with the intention of reducing costs'."
    },
    {
      prompt: "The report was so ___ that even the specialists struggled to follow it.",
      answer: "convoluted",
      options: ["convoluted", "convoluting", "convolution"],
      why: "'Convoluted' is an adjective describing something excessively complicated or difficult to follow. It describes the report itself, not the readers' reaction to it."
    },
    {
      prompt: "___ most other bird species, penguins are unable to fly.",
      answer: "Unlike",
      options: ["Unlike", "Alike", "Unless"],
      why: "'Unlike' introduces a noun phrase to show contrast. 'Most other bird species' makes clear that penguins are birds too, but they differ from most of them in their ability to fly."
    },
    {
      prompt: "The findings cast serious ___ on the reliability of the original data.",
      answer: "doubt",
      options: ["doubt", "suspicion", "uncertainty"],
      why: "'Cast doubt on' is an established collocation meaning to make something seem less reliable or certain. The noun 'doubt' belongs in this expression; the other nouns do not form the same natural phrase."
    },
    {
      prompt: "The evidence ___ the assumption that the two variables are independent.",
      answer: "undermines",
      options: ["undermines", "overthrows", "diminishes"],
      why: "'Undermine an assumption' is a natural academic collocation meaning to weaken its credibility or foundation. 'Overthrow' is more commonly used for governments or systems, while 'diminish' usually refers to reducing the amount or importance of something."
    },
    {
      prompt: "Good teachers are (A) patient, (B) organised, and (C) have (D) creativity.",
      sub: "Which part disrupts the parallel structure?",
      answer: "have",
      options: ["patient", "organised", "have"],
      why: "The list begins with adjectives, so the third item should also be an adjective. The corrected sentence is: 'Good teachers are patient, organised, and creative.' Keeping the same grammatical form makes the list easier to follow."
    },
    {
      prompt: "(A) Despite the road (B) was closed, (C) several drivers (D) ignored the warning.",
      sub: "Which part contains the grammatical error?",
      answer: "Despite",
      options: ["Despite", "was", "several"],
      why: "'Despite' introduces a noun phrase or gerund, not a finite clause. The corrected sentence is: 'Although the road was closed, several drivers ignored the warning.' Another valid version is: 'Despite the road closure, several drivers ignored the warning.'"
    },
    {
      prompt: "Marie Curie, (A) who she (B) won two Nobel Prizes, (C) was born (D) in Warsaw.",
      sub: "Which part contains the grammatical error?",
      answer: "who she",
      options: ["who she", "won", "was born"],
      why: "The relative pronoun 'who' already functions as the subject of the relative clause, so a second subject pronoun is unnecessary. The corrected sentence is: 'Marie Curie, who won two Nobel Prizes, was born in Warsaw.'"
    },
    {
      prompt: "The temple (A) was (B) build (C) more than a thousand years (D) ago.",
      sub: "Which part contains the grammatical error?",
      answer: "build",
      options: ["was", "build", "more than"],
      why: "A passive construction requires the past participle after 'was'. The corrected sentence is: 'The temple was built more than a thousand years ago.' The past participle of 'build' is 'built'."
    },
    {
      prompt: "Scientists (A) have (B) discover (C) several previously unknown species (D) in this forest.",
      sub: "Which part contains the grammatical error?",
      answer: "discover",
      options: ["have", "discover", "several"],
      why: "The Present Perfect uses 'have' or 'has' followed by a past participle. The corrected sentence is: 'Scientists have discovered several previously unknown species in this forest.' The past participle of 'discover' is 'discovered'."
    },
    {
      prompt: "(A) Only after the results were published (B) the researchers (C) recognised (D) the significance of the discovery.",
      sub: "Which part contains the grammatical error?",
      answer: "the researchers",
      options: ["Only after", "the researchers", "recognised"],
      why: "When 'only after' introduces the sentence, the main clause requires subject–auxiliary inversion. The corrected sentence is: 'Only after the results were published did the researchers recognise the significance of the discovery.' The auxiliary 'did' carries the past tense, so the main verb returns to its base form."
    },
    {
      prompt: "The museum has (A) an extensive (B) collection of (C) pottery ancient (D) from the region.",
      sub: "Which part contains the grammatical error?",
      answer: "pottery ancient",
      options: ["an extensive", "collection", "pottery ancient"],
      why: "In this noun phrase, the adjective normally precedes the noun. The corrected sentence is: 'The museum has an extensive collection of ancient pottery from the region.'"
    }
  ].map(q => ({ ...q, level: "C1-C2" }));

  const sentenceRescue = [
    {
      prompt: "Main idea: Standardised test scores provide only a partial picture of student ability.",
      sub: "Which sentence introduces a limitation that does not directly develop this argument?",
      answer: "The examination board revised its logo two years ago.",
      options: [
        "The examination board revised its logo two years ago.",
        "A timed test may not reveal how well a student applies knowledge in an unfamiliar situation.",
        "A single score can conceal substantial differences between students with similar results."
      ],
      why: "The logo revision provides background about the examination board but does not explain the limitations of test scores. The other sentences identify limitations in what scores can reveal. A relevant sentence should develop the paragraph's central claim, not merely mention the same general topic."
    },
    {
      prompt: "Main idea: Vocabulary development depends partly on repeated exposure to words in meaningful contexts.",
      sub: "Which sentence is least relevant to the argument?",
      answer: "Some publishing houses have moved their offices to smaller buildings.",
      options: [
        "Some publishing houses have moved their offices to smaller buildings.",
        "Encountering a word in different contexts can gradually clarify its range of meanings.",
        "Repeated encounters can strengthen the connection between a word's form and its meaning."
      ],
      why: "The location of publishing offices does not explain how repeated contextual exposure supports vocabulary development. The other sentences develop the central idea by explaining how repeated encounters strengthen knowledge of a word."
    },
    {
      prompt: "Main idea: Cities should invest in cycling infrastructure rather than relying exclusively on road expansion.",
      sub: "Which sentence weakens the paragraph's focus?",
      answer: "Several cycling brands have recently changed their advertising strategies.",
      options: [
        "Several cycling brands have recently changed their advertising strategies.",
        "Protected lanes can make cycling a more realistic option for commuters who feel unsafe sharing roads with cars.",
        "Reducing dependence on private vehicles can also ease pressure on limited urban space."
      ],
      why: "The advertising strategies of cycling brands do not support the argument about public infrastructure. The other sentences explain potential benefits of investing in cycling and reducing dependence on private vehicles."
    },
    {
      prompt: "Main idea: A gap year can develop independence, although its benefits depend on how it is used.",
      sub: "Which sentence is least relevant to this argument?",
      answer: "The academic calendar differs between universities in the northern and southern hemispheres.",
      options: [
        "The academic calendar differs between universities in the northern and southern hemispheres.",
        "Managing a limited budget can require travellers to make independent decisions.",
        "A poorly planned year may offer little opportunity for sustained learning or responsibility."
      ],
      why: "Academic calendar differences do not explain the possible benefits or limitations of a gap year. The other sentences develop the argument by addressing both its potential value and its conditions."
    },
    {
      prompt: "1) The policy has reduced the number of cars entering the city centre. 2) However, its effects have not been equally distributed. 3) Residents in outer districts still face limited public transport options.",
      sub: "Choose the most logical order.",
      answer: "1, 2, 3",
      options: ["1, 2, 3", "2, 3, 1", "3, 1, 2"],
      why: "The first sentence introduces the policy's positive result. 'However' signals a qualification, and the final sentence explains the inequality. The sequence moves from the general result to a limitation and then to a specific example."
    },
    {
      prompt: "1) This makes it difficult to establish whether the intervention caused the improvement. 2) The school reported higher test scores after introducing the programme. 3) During the same period, students also received additional weekly tutoring.",
      sub: "Choose the most logical order.",
      answer: "2, 3, 1",
      options: ["2, 3, 1", "3, 1, 2", "1, 2, 3"],
      why: "The sequence presents the reported improvement, introduces a competing explanation, and then explains the resulting problem of causal attribution. The word 'This' in sentence 1 refers to the presence of another possible explanation."
    },
    {
      prompt: "1) The findings therefore require cautious interpretation. 2) The sample consisted entirely of volunteers from one university. 3) Their responses may not represent the wider population.",
      sub: "Choose the most logical order.",
      answer: "2, 3, 1",
      options: ["2, 3, 1", "1, 2, 3", "3, 1, 2"],
      why: "The sample limitation is introduced first, its consequence is explained next, and the final sentence draws a cautious conclusion. 'Their responses' in sentence 3 refers back to the volunteers' responses in sentence 2."
    }
  ].map(q => ({ ...q, level: "C1-C2" }));

  const formLab = [
    {
      prompt: "The committee questioned the ___ of the proposed figures.",
      sub: "Choose the correct noun form.",
      answer: "validity",
      options: ["validity", "valid", "validate"],
      why: "The sentence requires an abstract noun after 'the'. 'Validity' refers to the quality of being well-founded or acceptable. In academic writing, it is often used to question whether a method, measure, or claim is justified."
    },
    {
      prompt: "The findings were treated with considerable ___.",
      sub: "Choose the correct noun form.",
      answer: "scepticism",
      options: ["scepticism", "sceptical", "sceptically"],
      why: "A noun is required after the adjective 'considerable'. 'Scepticism' means a tendency to question claims or evidence. The related adjective is 'sceptical': 'The reviewers were sceptical about the findings.'"
    },
    {
      prompt: "At present, the new evidence substantially ___ the original hypothesis.",
      sub: "Choose the correct verb form.",
      answer: "undermines",
      options: ["undermines", "undermined", "will undermine"],
      why: "'At present' establishes a current time reference, so the Present Simple is appropriate for describing the evidence's current effect. The singular subject 'evidence' takes 'undermines'. 'Undermined' would normally place the effect in the past, while 'will undermine' refers to the future."
    },
    {
      prompt: "The proposal was rejected because it was financially ___.",
      sub: "Choose the correct adjective form.",
      answer: "unviable",
      options: ["unviable", "unviability", "unviably"],
      why: "An adjective is required after the linking verb 'was' to describe the proposal. 'Unviable' means not capable of succeeding or being sustained, particularly in practical or financial terms."
    },
    {
      prompt: "The report offers a ___ account of the events.",
      sub: "Choose the adjective that best fits the context.",
      answer: "comprehensive",
      options: ["comprehensive", "comprehensively", "comprehension"],
      why: "'Comprehensive' is an adjective meaning thorough or covering the relevant aspects. It modifies 'account'. The related adverb is 'comprehensively', as in 'The events were comprehensively documented.'"
    },
    {
      prompt: "The researchers acknowledged the ___ of their initial assumptions.",
      sub: "Choose the correct noun form.",
      answer: "limitations",
      options: ["limitations", "limited", "limiting"],
      why: "A plural noun is needed after 'the'. 'Limitations' refers to weaknesses or boundaries. The phrase 'limitations of an assumption' identifies where that assumption may not apply or may fail to explain the evidence."
    },
    {
      prompt: "The organisation aims to ___ access to legal advice.",
      sub: "Choose the correct verb form.",
      answer: "facilitate",
      options: ["facilitate", "facilitation", "facilitated"],
      why: "The infinitive marker 'to' is followed by the base form of the verb. 'Facilitate access' is a common collocation meaning to make access easier or more readily available."
    },
    {
      prompt: "The results were not entirely ___ with the original prediction.",
      sub: "Choose the correct adjective form.",
      answer: "consistent",
      options: ["consistent", "consistency", "consistently"],
      why: "An adjective is required after 'were'. 'Consistent with' is a common expression meaning in agreement with or not contradicting something. The noun form is 'consistency'."
    },
    {
      prompt: "The study provides a useful ___ of the relationship between income and access to education.",
      sub: "Choose the correct noun form.",
      answer: "illustration",
      options: ["illustration", "illustrate", "illustrative"],
      why: "A noun is needed after the article and adjective. 'An illustration of a relationship' is an example or explanation that makes the relationship clearer. The verb is 'illustrate'."
    },
    {
      prompt: "The findings should not be interpreted ___.",
      sub: "Choose the correct adverb form.",
      answer: "uncritically",
      options: ["uncritically", "uncritical", "uncriticalness"],
      why: "An adverb is needed to modify 'interpreted'. 'Uncritically' means without sufficient examination or judgement. The sentence warns readers not to accept the findings without evaluating their evidence and limitations."
    },
    {
      prompt: "The policy was introduced without adequate public ___.",
      sub: "Choose the correct noun form.",
      answer: "consultation",
      options: ["consultation", "consult", "consultative"],
      why: "A noun is required after the adjective 'public'. 'Public consultation' is a common collocation for a process in which people or groups are invited to express their views before a decision is made."
    },
    {
      prompt: "The findings are broadly ___ with previous research.",
      sub: "Choose the correct adjective form.",
      answer: "compatible",
      options: ["compatible", "compatibility", "compatibly"],
      why: "An adjective is needed after 'are'. 'Compatible with' means able to exist or work consistently with something else. Here, the findings do not necessarily prove previous research, but they do not substantially conflict with it."
    },
    {
      prompt: "The report's conclusions were criticised for their lack of ___.",
      sub: "Choose the correct noun form.",
      answer: "precision",
      options: ["precision", "precise", "precisely"],
      why: "A noun is required after 'lack of'. 'Precision' refers to exactness or careful accuracy. The related adjective is 'precise': 'The report was not sufficiently precise.'"
    },
    {
      prompt: "The researchers attempted to ___ the effects of income and education.",
      sub: "Choose the correct verb form.",
      answer: "differentiate",
      options: ["differentiate", "differentiation", "different"],
      why: "The infinitive marker 'to' is followed by a verb. 'Differentiate' means to identify or establish a distinction between things. The noun is 'differentiation'."
    },
    {
      prompt: "The evidence remains ___ despite the additional investigation.",
      sub: "Choose the correct adjective form.",
      answer: "inconclusive",
      options: ["inconclusive", "inconclusively", "inconclusiveness"],
      why: "An adjective is required after the linking verb 'remains'. 'Inconclusive' means that the evidence has not produced a definite result. It does not necessarily mean that the evidence is unreliable."
    },
    {
      prompt: "The committee's decision was met with widespread ___.",
      sub: "Choose the correct noun form.",
      answer: "opposition",
      options: ["opposition", "opposing", "opposed"],
      why: "A noun is required after the adjective 'widespread'. 'Opposition' refers to resistance or disagreement. The related verb is 'oppose': 'Several members opposed the decision.'"
    },
    {
      prompt: "The author presents a ___ distinction between correlation and causation.",
      sub: "Choose the adjective that best fits the context.",
      answer: "crucial",
      options: ["crucial", "crucially", "cruciality"],
      why: "An adjective is needed to modify 'distinction'. 'Crucial' means extremely important. The distinction matters because observing that two variables change together does not, by itself, establish that one causes the other."
    },
    {
      prompt: "The data were collected using a relatively ___ method.",
      sub: "Choose the correct adjective form.",
      answer: "straightforward",
      options: ["straightforward", "straightforwardly", "straightforwardness"],
      why: "An adjective is required to modify 'method'. 'Relatively' is an adverb modifying that adjective. 'Straightforward' means simple to understand or carry out, not necessarily free from every limitation."
    },
    {
      prompt: "The findings have significant ___ for future policy.",
      sub: "Choose the correct noun form.",
      answer: "implications",
      options: ["implications", "implied", "implicitly"],
      why: "A plural noun is needed after 'significant'. 'Implications for policy' refers to the possible effects or consequences of the findings for future decisions."
    },
    {
      prompt: "The report was criticised for being unnecessarily ___.",
      sub: "Choose the correct adjective form.",
      answer: "verbose",
      options: ["verbose", "verbosity", "verbosely"],
      why: "An adjective is required after 'being'. 'Verbose' describes language that uses more words than necessary. The noun is 'verbosity', while 'verbosely' is the adverb."
    }
  ].map(q => ({ ...q, level: "C1-C2" }));

  const survivalTrip = [
    {
      prompt: "A client is insisting on a deadline that your team cannot realistically meet. You need to negotiate without dismissing the request.",
      answer: "I understand the urgency. Could we agree on the essential deliverables first and review the timeline against those?",
      options: [
        "I understand the urgency. Could we agree on the essential deliverables first and review the timeline against those?",
        "That deadline is unrealistic, so we will not be able to do it.",
        "We can try, but I cannot guarantee that anything will be ready."
      ],
      why: "The response acknowledges the client's concern, establishes a practical basis for negotiation, and invites agreement on priorities. It is constructive without promising something the team cannot deliver."
    },
    {
      prompt: "You need to inform a stakeholder that a project is delayed, while maintaining confidence in the team's ability to complete it.",
      answer: "The timeline has shifted by a week. We have identified the cause and adjusted the remaining milestones to keep the project on track.",
      options: [
        "The timeline has shifted by a week. We have identified the cause and adjusted the remaining milestones to keep the project on track.",
        "Unfortunately, we are behind schedule. We will do our best to finish as soon as possible.",
        "The project is delayed because several things went wrong, but we are working on it."
      ],
      why: "The response is transparent about the delay and provides specific information about corrective action. The alternatives communicate less clearly how the situation is being managed."
    },
    {
      prompt: "You disagree with a senior colleague's proposal, but want to challenge one of its assumptions constructively.",
      answer: "I can see the advantages of that approach. I am less certain about the cost assumptions, though. Could we examine those before proceeding?",
      options: [
        "I can see the advantages of that approach. I am less certain about the cost assumptions, though. Could we examine those before proceeding?",
        "The proposal is promising, but the costs are probably wrong.",
        "I agree with the general direction, although I think we may need to reconsider the entire proposal."
      ],
      why: "The response acknowledges the proposal's strengths, identifies a specific concern, and suggests a focused next step rather than rejecting the whole idea. This is a form of constructive disagreement."
    },
    {
      prompt: "A customer is frustrated about a charge that may have been applied incorrectly. You cannot promise a refund yet.",
      answer: "I can understand why the charge is concerning. Let me review the transaction first, and I will explain what options are available.",
      options: [
        "I can understand why the charge is concerning. Let me review the transaction first, and I will explain what options are available.",
        "I am sorry about that. We should be able to refund it once I have checked.",
        "I understand your concern, but the system applies charges automatically."
      ],
      why: "The response acknowledges the concern without promising an outcome before the facts have been checked. It also gives the customer a clear next step. This balances empathy with accuracy."
    }
  ].map(q => ({ ...q, level: "C1-C2" }));

  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
  D.formLab = (D.formLab || []).concat(formLab);
  D.survivalTrip = (D.survivalTrip || []).concat(survivalTrip);
})();
