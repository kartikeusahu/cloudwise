# CloudWise viva preparation

**What problem does CloudWise solve?** It helps a startup compare service models, deployment models, monthly simulated costs and elastic capacity.

**What is the difference between IaaS, PaaS and SaaS?** IaaS offers virtualized infrastructure and more control; PaaS provides a managed application platform; SaaS provides a complete application to end users.

**What are public, private, hybrid and community clouds?** Public is shared provider infrastructure; private is dedicated to one organization; hybrid combines environments; community cloud is shared by organizations with common needs.

**Why is utilization 70%?** It is a fixed hackathon parameter used in the capacity formula.

**Explain the instance formula.** Divide request rate by per-instance capacity multiplied by 0.70, round up, and enforce at least one instance.

**What does one-hour scale-up delay mean?** Capacity requested during an hour is not active until the next hour. If current capacity is insufficient, that hour is flagged as an SLA breach.

**Why use Neon?** It provides managed PostgreSQL with a free tier suitable for small hackathon scenario records.

**Why is the backend stateless?** Requests do not depend on in-memory session state; durable scenario data is stored in PostgreSQL.

**What happens with 800 concurrent users?** Serverless concurrency, database connections and quotas may become bottlenecks. Connection pooling, short requests, limits and monitoring help.

**What is the purpose of Zod?** Runtime validation of untrusted request JSON before calculation or persistence.

**What is the optional AI feature?** It converts plain-English workload descriptions into structured fields. Its output is validated and user-reviewed before use.

**What must be disclosed?** Declare AI tools used and describe their role honestly. Be ready to explain and modify every part of the code.
