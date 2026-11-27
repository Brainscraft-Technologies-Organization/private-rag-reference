# Permission-aware retrieval reference — Brainscraft Technologies

A small synthetic-data TypeScript reference for the retrieval stage of RAG. Authorization precedes lexical scoring; results include source identifiers and abstain when no token matches. No model generation, embeddings, network or client data is included. This is not a production security implementation or a complete RAG system.

## Run
Use Node.js 22.16.0 (the verified version), then run:

```sh
npm ci
npm test
```

The development dependency pins TypeScript 5.8.3. The underlying commands are `tsc -p tsconfig.json && node --test test.cjs`. No model API key is needed.

## Trust boundary
The principal must come from verified server-side authentication, never user-supplied tenant or role fields. Documents and ACLs must come from trusted storage. A production implementation must enforce authorization at storage/query boundaries, invalidate stale permissions, isolate caches, sanitize logs, handle prompt injection and evaluate retrieval relevance. Token overlap is intentionally a simple baseline, not a confidence measure. No claims of enterprise security or production performance are made.

## Evaluation
Tests check authorized evidence, cross-tenant exclusion, role exclusion, abstention, empty roles, invalid input and administrator tenant isolation. Synthetic fixtures do not establish real-world security or accuracy.

Prepared for Brainscraft Technologies (https://brainscraft.io). Released under the MIT license; see [LICENSE](LICENSE).

## Test evidence

On 27 November 2026, the supplied seven tests passed with Node.js 22.16.0 and TypeScript 5.8.3. These tests use synthetic fixtures and do not establish production security.

## Engineering guide

Read [How to evaluate permission-aware RAG systems](https://brainscraft.io/blogs/permission-aware-rag-evaluation/) for evaluation metrics, authorization boundaries, and production limitations.
