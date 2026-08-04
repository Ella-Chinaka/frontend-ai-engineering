# AI-Assisted Development Workflow Comparison

For this exercise, I built the same settings form feature twice using two different prompting approaches. The first implementation used a single vague prompt with very little context, while the second used a detailed prompt that included project context, constraints, expected behavior, reusable components, and a verification step.

The first approach was faster to start because it required almost no planning. However, the generated code required significant review and manual corrections. The implementation mixed responsibilities, lacked reusable components, and did not include tests. I also noticed that validation and accessibility considerations were either missing or only partially implemented, meaning additional work was required before the feature could be considered complete.

The second approach took longer to prepare because I spent more time writing the prompt and planning the implementation. However, the overall development process was smoother. Claude generated reusable components such as `FormField` and `SettingsForm`, updated the project dependencies appropriately, and created test files for the new components. The generated code followed a clearer structure and required much less manual editing.

Comparing both branches showed that investing time in prompt engineering reduced the overall review effort. Although the second prompt appeared slower initially, it produced a higher-quality implementation that was easier to understand, maintain, and verify.

One AI mistake I caught was that some generated code required verification against the existing project structure and dependencies before it could be accepted. Rather than assuming everything was correct, I reviewed the implementation, checked the generated files, and confirmed they fit the project before committing the changes.

This exercise demonstrated that AI-assisted development is not about accepting generated code without review. The quality of the result depended heavily on the quality of the prompt, the provided constraints, and the verification process. Going forward, I will spend more time designing prompts and validating AI-generated code before integrating it into my projects.