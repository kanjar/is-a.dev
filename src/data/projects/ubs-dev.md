When an onboarding request failed, the fields on screen only told part of the story. The application kept three layers of data behind the form, and a developer trying to reproduce the bug needed to see what was in each one.

I built a tool that ran inside the page. Developers could save a snapshot, change a value and try the request again. Restoring the snapshot let them test another idea without filling out the form from scratch.

The tool recorded network requests alongside browser logs and generated bug reports. Testers could also select a field or table cell to generate a Playwright locator for an automated test.

I packaged it as a single injectable script with its own styles so it could run alongside the application without changing how the forms looked.
