/* C1-C2 extension items: paragraph relevance, pragmatic choices and advanced tense/aspect. */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  D.paragraphDesk.push(
    {
      task: "Argue that cities should plant more street trees.",
      order: [
        "Street trees can lower surface temperatures in areas exposed to direct sunlight.",
        "Their shade may also reduce the energy nearby buildings require for cooling.",
        "For these reasons, urban tree planting should be treated as long-term infrastructure."
      ],
      extra: "The selection of urban tree species has changed considerably over the past century.",
      why: "The sentence concerns the history of species selection, but it does not develop the argument about the environmental and economic benefits of street trees.",
      level: "C1-C2"
    },
    {
      task: "Explain why sleep matters for learning.",
      order: [
        "Sleep contributes to learning in ways that extend beyond simply reducing tiredness.",
        "During sleep, the brain reorganises and strengthens some of the memories formed during the day.",
        "Students who repeatedly sacrifice sleep to study may therefore undermine the learning they are trying to improve."
      ],
      extra: "Sleep duration varies considerably across different mammal species.",
      why: "The sentence introduces comparative animal biology, whereas the paragraph explains the relationship between sleep and human learning.",
      level: "C1-C2"
    },
    {
      task: "Question a claim that a new app raised test scores.",
      order: [
        "The school reports that test scores increased after the learning app was introduced.",
        "However, the school also increased the number of weekly revision sessions during the same period.",
        "Without accounting for this additional intervention, the improvement cannot reliably be attributed to the app."
      ],
      extra: "The developers have recently introduced a feature that allows users to customise the app's colour scheme.",
      why: "The feature may be relevant to the product's design, but it provides no evidence about which intervention caused the improvement in test scores.",
      level: "C1-C2"
    },
    {
      task: "Present both the benefits and limitations of remote work.",
      order: [
        "Remote work can give employees greater control over their schedules and eliminate lengthy commutes.",
        "Nevertheless, reduced informal contact may limit the opportunities through which less experienced colleagues acquire workplace knowledge.",
        "Organisations therefore need to weigh individual flexibility against the mentoring and collaboration that physical interaction can support."
      ],
      extra: "Commercial demand for office furniture has fluctuated considerably in recent years.",
      why: "The sentence concerns a possible consequence of changing office use, but it does not address the advantages, disadvantages or organisational trade-offs of remote work.",
      level: "C1-C2"
    },
    {
      task: "Request funding to update a school library.",
      order: [
        "A substantial proportion of the library's collection has not been updated for eight years.",
        "Consequently, students may struggle to find reliable and sufficiently current sources for independent research.",
        "An annual allocation would allow the school to replace outdated materials and broaden access to relevant publications."
      ],
      extra: "The library's opening hours were extended by thirty minutes at the beginning of the academic year.",
      why: "The change in opening hours concerns access, but it does not support the specific request for funding to update the collection.",
      level: "C1-C2"
    },
    {
      task: "Explain why a small voluntary survey may not represent a whole school.",
      order: [
        "The survey found considerable support for moving the school day to a later start.",
        "However, participation was voluntary, meaning that students with particularly strong opinions may have been more likely to respond.",
        "The findings should therefore not be treated as a reliable reflection of the entire student population."
      ],
      extra: "The questionnaire was distributed in both printed and digital formats.",
      why: "The distribution formats may affect convenience, but the paragraph's central concern is self-selection and the representativeness of the sample.",
      level: "C1-C2"
    },
    {
      task: "Describe how a language can gradually disappear.",
      order: [
        "A language becomes increasingly vulnerable when parents no longer use it regularly with their children.",
        "This shift may occur when another language is perceived to offer greater access to education, employment or social mobility.",
        "As fewer children acquire the language naturally, the number of fluent speakers may decline across successive generations."
      ],
      extra: "Some languages use writing systems in which text is read from right to left.",
      why: "Writing direction is a feature of orthography, not an explanation of the social and intergenerational processes that lead to language decline.",
      level: "C1-C2"
    },
    {
      task: "Propose a fairer way to organise workplace meetings.",
      order: [
        "Our meetings tend to give disproportionate influence to colleagues who are comfortable speaking without preparation.",
        "Distributing the agenda in advance would give other participants time to consider their contributions.",
        "A structured opportunity for final comments could then ensure that less vocal members are also heard."
      ],
      extra: "The organisation recently replaced the meeting room's projector with a larger display.",
      why: "The equipment change may improve presentation quality, but it does not address the unequal distribution of speaking opportunities.",
      level: "C1-C2"
    }
  );

  D.survivalTrip.push(
    {
      prompt: "Your manager proposes a deadline that you believe is unrealistic.",
      answer: "I can work towards that date, provided we agree which parts of the project can be deferred.",
      options: [
        "I can work towards that date, provided we agree which parts of the project can be deferred.",
        "I would prefer a later deadline, although I understand why the current one matters.",
        "I will try to meet it, but I cannot guarantee that the result will be satisfactory."
      ],
      why: "The first response turns a disagreement into a negotiable condition and invites the manager to prioritise the work. The other responses express reservations but do not propose a practical adjustment.",
      level: "C1-C2"
    },
    {
      prompt: "A colleague repeatedly interrupts you during a meeting.",
      answer: "I'd like to finish this point first, and then I'd be interested to hear your perspective.",
      options: [
        "I'd like to finish this point first, and then I'd be interested to hear your perspective.",
        "I think we may be talking over one another. Could I finish before we move on?",
        "Perhaps I should leave this point for now and let you continue."
      ],
      why: "The first response establishes a clear boundary while explicitly acknowledging the colleague's contribution. The second is also polite, but frames the interruption as mutual rather than directly addressing the behaviour. The third avoids confrontation but gives up the opportunity to contribute.",
      level: "C1-C2"
    },
    {
      prompt: "You want a professor to reconsider a grade you believe does not reflect the assessment criteria.",
      answer: "Could we review the assessment of the argument section? I would appreciate clarification on how the criteria were applied.",
      options: [
        "Could we review the assessment of the argument section? I would appreciate clarification on how the criteria were applied.",
        "I was surprised by the result and wondered whether there might have been an oversight.",
        "I believe the argument section deserves a higher mark, although I may have misunderstood the rubric."
      ],
      why: "The first response identifies the specific area of concern and requests a review grounded in the criteria. The alternatives are reasonable, but one is less specific and the other asserts a preferred outcome before establishing the basis for it.",
      level: "C1-C2"
    },
    {
      prompt: "A hotel guest is upset because they have been assigned the wrong room.",
      answer: "I'm sorry for the confusion. I'll arrange the correct room and check whether the change affects your booking.",
      options: [
        "I'm sorry for the confusion. I'll arrange the correct room and check whether the change affects your booking.",
        "I understand why that is frustrating. Let me see what alternatives are available.",
        "The reservation system appears to have made an error, but I'll ask a colleague to look into it."
      ],
      why: "The first response combines an apology with a concrete action and checks for possible consequences. The alternatives acknowledge the problem but leave the immediate resolution less certain.",
      level: "C1-C2"
    },
    {
      prompt: "You need to decline an additional assignment because your current workload is already full.",
      answer: "I'd be glad to contribute, but taking this on now would compromise the work already scheduled for this week.",
      options: [
        "I'd be glad to contribute, but taking this on now would compromise the work already scheduled for this week.",
        "I don't think I can take on anything else at the moment, unless the deadline is flexible.",
        "I may be able to fit it in, although I would need to postpone some of my existing tasks."
      ],
      why: "The first response communicates a clear limitation and explains its professional consequence. The other responses are also possible, but leave more uncertainty about capacity or imply that existing commitments can be moved.",
      level: "C1-C2"
    },
    {
      prompt: "You have not understood the final stage of a technical explanation.",
      answer: "I follow the overall process, but could you illustrate the final step with a concrete example?",
      options: [
        "I follow the overall process, but could you illustrate the final step with a concrete example?",
        "Could you go over the whole procedure again? I may have missed something.",
        "I understand most of it, although the final stage is still a little unclear."
      ],
      why: "The first response identifies the precise point of difficulty and requests a useful form of clarification. The alternatives are polite, but either request more repetition than necessary or fail to specify what would help.",
      level: "C1-C2"
    },
    {
      prompt: "A client requests a discount that your company cannot offer.",
      answer: "I'm afraid the fee itself is fixed, but we could review the scope to see whether a more suitable package is possible.",
      options: [
        "I'm afraid the fee itself is fixed, but we could review the scope to see whether a more suitable package is possible.",
        "We are unable to offer discounts, although I can explain what the current fee covers.",
        "I understand your budget concerns, but I would not want to promise a reduction that I cannot authorise."
      ],
      why: "The first response maintains the pricing boundary while offering a practical alternative. The other responses are professionally appropriate, but do not offer the same direct route to adjusting the arrangement.",
      level: "C1-C2"
    },
    {
      prompt: "You need to tell a teammate that their draft requires substantial revision.",
      answer: "The research gives us a solid foundation, but the central argument is difficult to follow. Could we reorganise the sections around the main claim?",
      options: [
        "The research gives us a solid foundation, but the central argument is difficult to follow. Could we reorganise the sections around the main claim?",
        "There is useful material here, although I think the structure needs more work before we can submit it.",
        "I think we should reconsider the draft as a whole, particularly how the evidence supports the conclusion."
      ],
      why: "The first response balances specific criticism with a concrete collaborative proposal. The other responses are constructive, but are less explicit about the problem or the revision strategy.",
      level: "C1-C2"
    }
  );

  D.tenseLab.push(
    {
      prompt: "By the time the report is published, we ___ the data for two years.",
      answer: "will have been analysing",
      options: [
        "will have been analysing",
        "will be analysing",
        "will have analysed"
      ],
      tense: "Future perfect continuous",
      why: "The sentence emphasises the duration of an activity continuing up to a future reference point.",
      level: "C1-C2"
    },
    {
      prompt: "Hardly had she sat down when the phone ___.",
      answer: "rang",
      options: [
        "rang",
        "had rung",
        "has rung"
      ],
      tense: "Past simple after negative adverbial inversion",
      why: "After 'Hardly had', the first event is in the past perfect. The following event is normally expressed in the past simple.",
      level: "C1-C2"
    },
    {
      prompt: "This is the third time he ___ the deadline this year.",
      answer: "has missed",
      options: [
        "has missed",
        "missed",
        "is missing"
      ],
      tense: "Present perfect",
      why: "The present perfect connects repeated events within a period that is still relevant or unfinished.",
      level: "C1-C2"
    },
    {
      prompt: "I'd rather you ___ the matter with the client until we have agreed on a position.",
      answer: "didn't discuss",
      options: [
        "didn't discuss",
        "don't discuss",
        "wouldn't discuss"
      ],
      tense: "Past simple with would rather",
      why: "When the subject after 'would rather' is different from the subject of the preference, a past form expresses a present or future preference.",
      level: "C1-C2"
    },
    {
      prompt: "It's high time the council ___ the drainage system.",
      answer: "repaired",
      options: [
        "repaired",
        "repairs",
        "will repair"
      ],
      tense: "Past simple in a present-time unreal construction",
      why: "'It's high time' is followed by a past form to express that an action should already happen or is overdue.",
      level: "C1-C2"
    },
    {
      prompt: "No sooner ___ the doors than the crowd rushed in.",
      answer: "had they opened",
      options: [
        "had they opened",
        "they had opened",
        "did they opened"
      ],
      tense: "Past perfect with inversion",
      why: "When 'No sooner' begins the clause, subject-auxiliary inversion is required. The earlier event takes the past perfect.",
      level: "C1-C2"
    },
    {
      prompt: "When the audit begins on Monday, she ___ at the company for exactly ten years.",
      answer: "will have been working",
      options: [
        "will have been working",
        "has been working",
        "will be working"
      ],
      tense: "Future perfect continuous",
      why: "The sentence measures the duration of her employment up to a specific future point.",
      level: "C1-C2"
    },
    {
      prompt: "Had the sensor failed, the alarm ___.",
      answer: "would not have sounded",
      options: [
        "would not have sounded",
        "will not sound",
        "would not sound"
      ],
      tense: "Third conditional with inversion",
      why: "The inverted 'Had the sensor failed' expresses an unreal past condition. Its hypothetical result takes 'would have' plus the past participle.",
      level: "C1-C2"
    }
  );
})();