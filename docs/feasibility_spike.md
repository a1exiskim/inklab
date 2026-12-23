# InkLab — Feasibility Spike

## 1. Purpose

Investigate the technical feasibility of InkLab's two highest-risk image workflows before committing to implementation approaches or application architecture.

The experiments will focus on:

- AI-powered tattoo design refinement.
- Photo-based tattoo visualization.

The goal is to understand the capabilities, limitations, costs, and tradeoffs of potential approaches.

## 2. AI Tattoo Refinement

### Objective
Determine whether AI image-editing models can make targeted modifications to existing tattoo designs without modifying unspecified elements.


### Experiments

#### Experiment 1 — text changes

**Model:** ChatGPT 

**Input:** ![heavenly](heavenly_tat.jpg)

**Prompt:** Here is a tattoo design I like but I want the word to be "Gratitude" instead of ""heavenly". Keep the font and the placement of the tattoo the same, just change the word to "Gratitude". 

**Expected result:** The exact font and placement of tattoo should be remain intact; only the word should be changed to "Gratitude". 

**Actual result:** ![Gratitude](Gratitude_tat.png)

**Observations:** Overall, pretty accurate change. If you look closely, however, there is a gap in second "t" and it merges into the left half of the "u", making it hard to distinguish between the letters. 


---

#### Experiment 2 — generation from scratch

**Model:** Gemini Nano Banana 3

**Input:** prompts below

**Prompt 1:** Generate me a wolf face tattoo with fine-line flowers surrounding it. It should be designed to fit on a forearm.

**Actual result 1:** ![wolf1](wolf1.jpeg)

**Prompt 2:** Remove all details from the fur and remove shading from the flowers; make it like a plain stencil drawing. Place it on a forearm.


**Actual result 2:** ![wolf2](wolf2.jpeg)

**Prompt 3:** Lay the tattoo over the back of a forearm.

**Result 3:** ![wolf3](wolf3.jpeg)

**Observations:** My first ambiguous prompt resulted in an ambiguous result. Although it did follow the description, it seemed less like a tattoo sketch and more like a proper pencil & paper sketch. For the second prompt, I honed in on the details of the fur and flower and it delivered. It also placed on the correct body part. When I told it lay it over the back of the forearm, I noticed the activity status messages taking into consideration "dorsal/posterior anatomy" and "hand orientation". The second status message was interesting because no where in my prompt did I mention anything about a hand. 


---

### Findings

- Strengths:
    * Time to generate was appropiate.
- Limitations:
    * For users with less of a design in mind may struggle to find AI as helpful compared to users with a more complete design in mind. Prompt responses are quite literal. 
- Notable issues:
    * Cursive/flowy text may not be accurately modified.
    * May overwork itself, as seen with the "hand orientation" from Gemini.
    
- Cost and generation time:
    * ChatGPT's base model only allows for 3 file uploads and roughly 2-3 image generations. 
    * In my experience with image generation in general with Gemini, I have never run into any limits. 
    * generation times across both were similar.

### Conclusion

* Specific prompts tend to output better results; this can be a downside for users who do not have a full design planned out before interacting with it. 
* For this MVP, the minor errors and the overwork is justifiable as this is the first iteration. As we train the model errors are still to be expected, but less expected for a generic prompt such as the first experiment. However, even ChatGPT made errors with such a generic prompt, so will these errors just have to be accepted for out model?  

---

## 3. Overall Findings and Decisions

### What We Learned

- AI can change text in an existing tattoo design, but small lettering details may still come out unclear.
- Clearer instructions helped the AI simplify the wolf and flowers.
- The AI could also place the design on a forearm when asked.
- The AI's status messages showed it considered details that were not in the prompt, such as hand orientation, when placing the tattoo.
- These tests show that the workflows are possible to explore, but they do not yet tell us how consistent the results are or how well they will work in the web app.
- Photo-based visualization has not been tested yet, so we cannot choose between image overlays and AI-generated composites.

### Recommended Approaches

- Keep exploring AI refinement with clear, specific instructions and one requested change at a time.
- Treat tattoo design generation and tattoo placement as separate steps. This should make it easier to refine the design without changing where it is placed.
- Test both a movable image overlay and an AI-generated composite on the same body photo before choosing an approach.
- Do not choose an AI provider based only on these tests. Check whether the model is available for the web app and record its cost, speed, and image privacy rules.

### Outstanding Questions

- How often can the AI make a requested change while keeping the rest of the design intact?
- How accurately can it change lettering without misspelling the new word or changing the style?
- Can the AI place a tattoo reliably without adding unwanted details?
- How are uploaded images stored, used to improve AI, and deleted by each provider?
- If external images are used as references, can InkLab keep and show their source information?
- What are the cost and processing time for each workflow?

### Implications for Architecture

- Keep the original design and each refined version so users can return to earlier results.
- Keep the tattoo design separate from the body photo when using an image overlay, so users can move, resize, and rotate it.
- Keep AI generation, image refinement, and photo placement as separate parts of the system. The tests suggest they may need different tools and approaches.
- Wait to choose an AI provider until its app access, cost, speed, and privacy rules have been checked.
