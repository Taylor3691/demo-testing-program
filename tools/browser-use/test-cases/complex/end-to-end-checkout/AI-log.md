# Browser Use complex checkout AI log

## December 10, 2026 · Adapt the Selenium scenario

> Ok, check the @tasks-update.md. The existing script is for Selenium IDE, now to the other tools, Browser Use

Codex prepared the [checkout dataset](data/checkout-cases.json), [Python assertion helpers](tests/checkout_checks.py), [demo guide](README.md), and [reusable checkout prompt](../../../prompts/checkout-complex.md).

## December 10, 2026 · Prepare the recording

- “run the eshop, oh and make sure to restart the backend so the coupon can be used again”
- “Hey in the script, can u add more detail to the action that i have to do, its currently pretty vague and i cant understand it”
- The user asked why `use-session.ps1` showed two `about:blank` tabs but no chat. Codex explained that the script connects to Chrome and the operator starts the run by sending the prompt in the agent chat.

## December 10, 2026 · Recorded run

The operator sent this prompt to Codex after preparing the dedicated Chrome session.

```text
Follow tools/browser-use/prompts/checkout-complex.md and run both checkout
cases live with Browser Use CLI. Use the session I just set up, bring the
dedicated Chrome tab into view, and show me the report path when finished.
```

The agent ran both cases and reported 11 passing and 3 failing checkpoints. The two total-field checks and the cart-clear check failed. The generated report was saved locally at `tools/browser-use/test-summary/complex-checkout/agent-20261210-201053-929/report.html`.

## December 10, 2026 · Submission files

The user asked for background music suggestions, provided the finished video URL, and asked Codex to add it to the tool README, commit the update, and push the branch. Codex also added the video link to the checkout guide. The narration script and assignment files were kept local at the user's request. [Browser Use demonstration videos](../../../README.md#demonstration-videos)
