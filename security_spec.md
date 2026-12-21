# Security Spec — İzci Pati Shared Voice Clips

## Data Invariants
1. Every document in `/voiceClips/{clipKey}` represents a published educational voice clip containing **no PII**.
2. `clipKey` in the document path must match `^[a-zA-Z0-9_\-]+$`, be `<= 128` chars, and match `data.clipKey`.
3. Only the verified bootstrapped admin (`request.auth.token.email_verified == true && request.auth.token.email == 'rezzenhaciibrahim@gmail.com'`) can create, update, or delete clips.
4. `allow get` is public only for valid `clipKey` documents so children can hear narration without signing in.
5. `allow list` strictly requires `resource.data.isPublished == true` (never blanket `true`).
6. `audioBase64` is strictly bounded (`100..700000` chars) and `mimeType` must start with `audio/`.
7. `ownerId` and `createdAt` are immutable after creation; timestamps must equal `request.time`.

## Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated `create` on `/voiceClips/giris_hosgeldin`.
2. Non-admin authenticated user `create` on `/voiceClips/giris_hosgeldin`.
3. Spoofed admin email with `email_verified: false` attempting `create`.
4. Admin `create` with mismatched `ownerId != request.auth.uid`.
5. Admin `create` with extra shadow field `{ "isVerified": true }`.
6. Admin `create` with path ID poisoning (`/voiceClips/bad id!@#` or 200-char ID).
7. Admin `create` with invalid `mimeType` (`"text/html"`).
8. Admin `create` with oversized `audioBase64` (`> 700000` chars).
9. Admin `create` with forged client timestamp (`createdAt != request.time`).
10. Admin `update` attempting to mutate `ownerId` or `createdAt`.
11. Admin `update` sending invalid type for `isPublished` (`"yes"`).
12. Non-admin authenticated user attempting `delete` on `/voiceClips/giris_hosgeldin`.
