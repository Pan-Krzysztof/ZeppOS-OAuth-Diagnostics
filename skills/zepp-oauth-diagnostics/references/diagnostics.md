# Evidence guide

## Source and scope

Report means a user-supplied category snapshot, manual means a human classification, synthetic means an exercise, historical means earlier evidence. None is independently authenticated. A target label is a configuration value. It does not show which device ran a test.

In the project notes, 0.0.1 produced HTTP 400 with a missing client ID after query parameters were embedded in the base URL. Version 0.0.2 produced HTTP 401 with a deliberately invalid client in tests 1 and 2. Test 3 showed plain. These findings do not verify 0.1.0. The sample files are synthetic.

## Interpreting a row

- valid means the analyzer recognized a request. invalid and not_tested have no parameter fields. missing, empty, other and present describe classification only.
- zepp is a match to the expected redirect. It says nothing about domain control or registration. other can reflect additional parameters.
- code requests an authorization code. offline and consent express intent. No grant, refresh or successful exchange follows from these labels.
- A present challenge plus plain or S256 describes a request. S256 recognition does not prove generation by Zepp. Never recover or compare raw PKCE values. State and nonce presence cannot establish verification.
- Tests 1 and 2 compare basic and extra parameters. Test 3 inspects a generated request. Test 4 is the automatic exchange path. The most recent callback may belong to a different attempt from the request. returned is a return event, token_present is field recognition, callback_only is an unknown response shape. None establishes identity. denied and error are categories. manual_cancel is a user note. not_observed is not proof of cancellation.
- HTTP 400 suggests checking request construction. HTTP 401 suggests checking client registration and method. A status alone cannot identify a cause. Keep conflicting reported reasons visible as uncertainty. If a placeholder is intentional, do not recommend submitting real credentials.
- For comparison clear previous results on the test device, vary a single option, then classify the next observation independently. Test actual callback delivery and rendering on a paired watch and phone. Do not ask for sign-in, token exchange or sensitive screenshots.
