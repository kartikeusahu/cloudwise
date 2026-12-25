# Manual test checklist

- [ ] Load `/` and navigate to workload estimator.
- [ ] Submit a valid 24-value traffic curve.
- [ ] Reject missing or non-24-value traffic arrays through `POST /api/estimate`.
- [ ] Confirm 0 req/s still requires minimum one instance.
- [ ] Toggle OS control and confirm IaaS recommendation.
- [ ] Toggle campus data residency and confirm Private deployment.
- [ ] Confirm storage = GB × ₹2 and transfer = GB × ₹5.
- [ ] Check 720-hour billing and 40% reserved discount.
- [ ] Create a peak that needs additional instances and confirm one-hour delay/breach behavior.
- [ ] Save scenario with a configured database and open `/scenario/:id`.
- [ ] Confirm `/health` returns problem 2 and the configured roll number.
- [ ] Test AI parser only if NVIDIA_API_KEY is configured.
