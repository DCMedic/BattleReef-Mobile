# BattleReef internal TestFlight access

This manual workflow is scoped to com.battlereef.mobile, iOS 0.9.2 (4), the BattleReef Internal group and one email controlled by the repository owner. It cannot upload, expire or submit a build. It never creates an account, changes a role, adds a build to a group, deletes access or resends an invitation. Adding a tester to an existing group can trigger an Apple invitation and future automatic distribution under that group's settings.

## Provisioning

Use a dedicated Apple API key with access to this app and permission to manage TestFlight. Prefer an individual key for a user restricted to this app. Team keys can access other apps. Never repurpose the Expo submission key. Store the following only as environment secrets in testflight-management. Do not paste them into chat or logs.

- ASC_PRIVATE_KEY contains the complete multiline contents of the downloaded .p8 file.
- ASC_KEY_ID contains its Apple key ID.
- ASC_TESTER_EMAIL contains the original internal tester invitation address.
- ASC_ISSUER_ID applies only to a team key. Leave it unset for an individual key.

Keep main as the sole allowed branch, DCMedic as required reviewer, and administrator bypass disabled. Check these protections before adding any secrets. Inspect all workflow changes at the proposed SHA before approving any environment request. The owner can review their own run. Do not approve unexpected workflows. Revoke the dedicated key at Apple and remove the secrets if access is no longer needed.

## Operation

In GitHub Actions select TestFlight internal access, Run workflow, main, inspect. Review and approve the environment request. Read the run summary. If membership is missing and the scope matches, run restore and review again. A single POST adds only the existing tester to the existing internal group. A second lookup verifies membership and build association. No live access is proven by a passing mock test. Confirm on the tester's device.

If membership is pending, accept the invitation. For missing records, use App Store Connect to verify the user can access the app. For broader group access, verify the intended audience before any manual action. If the API reports an error after a write, inspect before considering any retry. Never use a new build or external testing as a recovery shortcut.
