# Phase 2: Form Generation Workflow Comparison

In this drill, I built a React vehicle maintenance form using two distinct prompting strategies. The goal was to compare the output of a single vague prompt against a highly engineered, multi-step constraint prompt.

## Correctness and Edge Cases
The most glaring AI mistake in the lazy round was its catastrophic failure regarding data validation. The AI added the `noValidate` attribute to the `<form>` element while simultaneously relying entirely on native HTML5 attributes like `required` and `min="0"` for its field constraints. By explicitly applying `noValidate`, the AI completely disabled the browser's native checks it was trying to use. If I tried to log an oil change for the Cruze with a future date or a negative mileage value, the form silently accepted it and immediately dumped the invalid data into the success UI state.

Conversely, the engineered branch handled state cleanly via React hooks and implemented explicit JavaScript validation logic before allowing a submission. The submit button dynamically disabled if the mileage was less than zero, if the cost was invalid, or if the service date was in the future. It also correctly managed an `isSubmitting` state to mock the 1-second network latency, preventing duplicate submissions.

## Accessibility (A11y)
While the lazy branch did include basic `<label htmlFor>` attributes, it completely failed at communicating errors to assistive technologies. Because validation was bypassed, there were no error messages or dynamic error states. 

The engineered branch strictly adhered to semantic HTML with robust error handling. Every input was paired with an explicit inline error message. Furthermore, the engineered branch successfully implemented `aria-invalid` attributes tied directly to the React error state, ensuring that validation failures were broadcasted semantically alongside visual cues.

## Review Effort and Time
The difference in review effort was substantial. The lazy prompt took less than 30 seconds to write, but the resulting code was a functional liability. Bringing that component up to production standards—fixing the broken validation logic, adding asynchronous state management, and wiring up ARIA error attributes—would have required at least 20 to 30 minutes of manual refactoring. 

The engineered prompt took a few minutes to draft using Plan mode, which initially felt slower. However, the end-to-end process was significantly faster. Because the AI was constrained by explicit rules and forced to write accompanying tests using React Testing Library, it generated merge-ready code on the first pass. This completely eliminated the manual refactoring phase, proving that time spent engineering the prompt directly reduces total development time.