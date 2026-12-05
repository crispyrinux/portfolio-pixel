import React from "react";

export type SchematicKind =
  | "p2p-chunks"
  | "competition-ws"
  | "web3-ledger"
  | "aws-rehost";

export function SystemSchematic({
  kind,
  className = "",
}: {
  kind: SchematicKind;
  className?: string;
}) {
  if (kind === "p2p-chunks") {
    return (
      <div
        className={`border-2 border-[var(--border-default)] bg-[var(--surface-muted)] p-3 ${className}`}
      >
        <p className="mb-2 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-secondary)] uppercase">
          WIRE TOPOLOGY // 5-BYTE BINARY FRAME OVER mTLS 1.3
        </p>
        <svg
          viewBox="0 0 360 110"
          role="img"
          aria-label="Peer A to Peer B direct mTLS 1.3 TCP transfer with 512 KB SHA-256 verified chunks"
          className="pixel-crisp h-auto w-full"
        >
          <rect x="8" y="14" width="96" height="82" fill="var(--surface-card)" stroke="var(--border-default)" strokeWidth="2" />
          <rect x="8" y="14" width="96" height="20" fill="var(--accent-primary)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="16" y="28" fill="var(--accent-on-primary)" fontSize="9" fontFamily="monospace" fontWeight="bold">
            NODE A (ED25519)
          </text>
          <text x="16" y="50" fill="var(--ink-primary)" fontSize="8.5" fontFamily="monospace">
            mDNS :5353
          </text>
          <text x="16" y="66" fill="var(--ink-primary)" fontSize="8.5" fontFamily="monospace">
            512KB Chunks
          </text>
          <text x="16" y="82" fill="var(--ink-secondary)" fontSize="8" fontFamily="monospace">
            SHA-256 Manifest
          </text>

          <line x1="104" y1="44" x2="256" y2="44" stroke="var(--border-default)" strokeWidth="2" />
          <rect x="132" y="32" width="96" height="22" fill="var(--surface-sky-band)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="140" y="46" fill="var(--ink-on-sky)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
            mTLS 1.3 STREAM
          </text>

          <rect x="132" y="64" width="18" height="14" fill="var(--accent-primary)" stroke="var(--border-default)" strokeWidth="2" />
          <rect x="156" y="64" width="18" height="14" fill="var(--accent-primary)" stroke="var(--border-default)" strokeWidth="2" />
          <rect x="180" y="64" width="18" height="14" fill="var(--accent-secondary)" stroke="var(--border-default)" strokeWidth="2" />
          <rect x="204" y="64" width="18" height="14" fill="var(--surface-card)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="132" y="92" fill="var(--ink-secondary)" fontSize="8" fontFamily="monospace">
            Bitfield Resume (0% re-dl)
          </text>

          <rect x="256" y="14" width="96" height="82" fill="var(--surface-card)" stroke="var(--border-default)" strokeWidth="2" />
          <rect x="256" y="14" width="96" height="20" fill="var(--accent-primary)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="264" y="28" fill="var(--accent-on-primary)" fontSize="9" fontFamily="monospace" fontWeight="bold">
            NODE B (STAGING)
          </text>
          <text x="264" y="50" fill="var(--ink-primary)" fontSize="8.5" fontFamily="monospace">
            .p2p/staging/
          </text>
          <text x="264" y="66" fill="var(--ink-primary)" fontSize="8.5" fontFamily="monospace">
            Hash Check: OK
          </text>
          <text x="264" y="82" fill="var(--ink-secondary)" fontSize="8" fontFamily="monospace">
            SSE :8080 UI
          </text>
        </svg>
      </div>
    );
  }

  if (kind === "competition-ws") {
    return (
      <div
        className={`border-2 border-[var(--border-default)] bg-[var(--surface-muted)] p-3 ${className}`}
      >
        <p className="mb-2 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-secondary)] uppercase">
          CONTEST ENGINE // GO + GIN + REDIS + POSTGRESQL TX
        </p>
        <svg
          viewBox="0 0 360 110"
          role="img"
          aria-label="Teams connect via REST and WebSocket to Go Gin contest engine backed by Redis state and PostgreSQL transactions"
          className="pixel-crisp h-auto w-full"
        >
          <rect x="8" y="22" width="84" height="66" fill="var(--surface-card)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="16" y="42" fill="var(--ink-primary)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
            TEAM CLIENTS
          </text>
          <text x="16" y="58" fill="var(--ink-secondary)" fontSize="8" fontFamily="monospace">
            JWT Auth
          </text>
          <text x="16" y="74" fill="var(--ink-secondary)" fontSize="8" fontFamily="monospace">
            WS + REST
          </text>

          <line x1="92" y1="55" x2="128" y2="55" stroke="var(--border-default)" strokeWidth="2" />

          <rect x="128" y="14" width="104" height="82" fill="var(--surface-card)" stroke="var(--border-default)" strokeWidth="2" />
          <rect x="128" y="14" width="104" height="20" fill="var(--accent-primary)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="136" y="27" fill="var(--accent-on-primary)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
            GO / GIN SERVICE
          </text>
          <text x="136" y="49" fill="var(--ink-primary)" fontSize="8" fontFamily="monospace">
            Attempt Lock
          </text>
          <text x="136" y="64" fill="var(--ink-primary)" fontSize="8" fontFamily="monospace">
            Auto-Grader
          </text>
          <text x="136" y="79" fill="var(--ink-secondary)" fontSize="8" fontFamily="monospace">
            WS Hub Broadcast
          </text>

          <line x1="232" y1="36" x2="262" y2="36" stroke="var(--border-default)" strokeWidth="2" />
          <line x1="232" y1="76" x2="262" y2="76" stroke="var(--border-default)" strokeWidth="2" />

          <rect x="262" y="16" width="90" height="36" fill="var(--surface-sky-band)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="270" y="32" fill="var(--ink-on-sky)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
            REDIS CACHE
          </text>
          <text x="270" y="45" fill="var(--ink-on-sky)" fontSize="7.5" fontFamily="monospace">
            Live Timer/State
          </text>

          <rect x="262" y="58" width="90" height="38" fill="var(--surface-card)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="270" y="74" fill="var(--ink-primary)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
            POSTGRESQL
          </text>
          <text x="270" y="88" fill="var(--ink-secondary)" fontSize="7.5" fontFamily="monospace">
            GORM ACID Tx
          </text>
        </svg>
      </div>
    );
  }

  if (kind === "web3-ledger") {
    return (
      <div
        className={`border-2 border-[var(--border-default)] bg-[var(--surface-muted)] p-3 ${className}`}
      >
        <p className="mb-2 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-secondary)] uppercase">
          RECONCILIATION // OFF-CHAIN PRISMA LEDGER &lt;-&gt; EVM VIEM
        </p>
        <svg
          viewBox="0 0 360 110"
          role="img"
          aria-label="NestJS service reconciling PostgreSQL double-entry ledger with EVM smart contract events via Viem"
          className="pixel-crisp h-auto w-full"
        >
          <rect x="8" y="18" width="102" height="74" fill="var(--surface-card)" stroke="var(--border-default)" strokeWidth="2" />
          <rect x="8" y="18" width="102" height="18" fill="var(--accent-primary)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="15" y="30" fill="var(--accent-on-primary)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
            NESTJS API
          </text>
          <text x="15" y="50" fill="var(--ink-primary)" fontSize="8" fontFamily="monospace">
            JWT + RBAC
          </text>
          <text x="15" y="66" fill="var(--ink-primary)" fontSize="8" fontFamily="monospace">
            State Syncer
          </text>
          <text x="15" y="82" fill="var(--ink-secondary)" fontSize="7.5" fontFamily="monospace">
            Viem RPC Client
          </text>

          <line x1="110" y1="38" x2="236" y2="38" stroke="var(--border-default)" strokeWidth="2" />
          <line x1="110" y1="74" x2="236" y2="74" stroke="var(--border-default)" strokeWidth="2" />

          <rect x="236" y="16" width="116" height="38" fill="var(--surface-sky-band)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="244" y="32" fill="var(--ink-on-sky)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
            EVM CONTRACTS
          </text>
          <text x="244" y="46" fill="var(--ink-on-sky)" fontSize="7.5" fontFamily="monospace">
            Tokenized Debt Tx
          </text>

          <rect x="236" y="60" width="116" height="36" fill="var(--surface-card)" stroke="var(--border-default)" strokeWidth="2" />
          <text x="244" y="76" fill="var(--ink-primary)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
            POSTGRES + PRISMA
          </text>
          <text x="244" y="89" fill="var(--ink-secondary)" fontSize="7.5" fontFamily="monospace">
            Double-Entry Ledger
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`border-2 border-[var(--border-default)] bg-[var(--surface-muted)] p-3 ${className}`}
    >
      <p className="mb-2 font-mono text-[11px] font-bold tracking-wider text-[var(--ink-secondary)] uppercase">
        CLOUD REHOSTING // STATEFUL NODE.JS WORKLOAD ON AWS EC2
      </p>
      <svg
        viewBox="0 0 360 110"
        role="img"
        aria-label="HTTP client with HttpOnly cookie routing to AWS EC2 Node.js process with RAM session map and MySQL persistence"
        className="pixel-crisp h-auto w-full"
      >
        <rect x="8" y="28" width="82" height="54" fill="var(--surface-card)" stroke="var(--border-default)" strokeWidth="2" />
        <text x="15" y="48" fill="var(--ink-primary)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          HTTP CLIENT
        </text>
        <text x="15" y="64" fill="var(--ink-secondary)" fontSize="7.5" fontFamily="monospace">
          HttpOnly Cookie
        </text>

        <line x1="90" y1="55" x2="122" y2="55" stroke="var(--border-default)" strokeWidth="2" />

        <rect x="122" y="12" width="230" height="86" fill="var(--surface-card)" stroke="var(--border-default)" strokeWidth="2" />
        <rect x="122" y="12" width="230" height="18" fill="var(--accent-primary)" stroke="var(--border-default)" strokeWidth="2" />
        <text x="130" y="24" fill="var(--accent-on-primary)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          AWS EC2 INSTANCE // SECURITY GROUP :8080
        </text>

        <rect x="132" y="40" width="98" height="48" fill="var(--surface-muted)" stroke="var(--border-default)" strokeWidth="2" />
        <text x="138" y="56" fill="var(--ink-primary)" fontSize="8" fontFamily="monospace" fontWeight="bold">
          NODE.JS HTTP
        </text>
        <text x="138" y="70" fill="var(--ink-secondary)" fontSize="7.5" fontFamily="monospace">
          RAM Session Map
        </text>
        <text x="138" y="81" fill="var(--ink-secondary)" fontSize="7.5" fontFamily="monospace">
          PBKDF2-SHA512
        </text>

        <line x1="230" y1="64" x2="252" y2="64" stroke="var(--border-default)" strokeWidth="2" />

        <rect x="252" y="40" width="90" height="48" fill="var(--surface-sky-band)" stroke="var(--border-default)" strokeWidth="2" />
        <text x="260" y="58" fill="var(--ink-on-sky)" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          MYSQL :3306
        </text>
        <text x="260" y="74" fill="var(--ink-on-sky)" fontSize="7.5" fontFamily="monospace">
          Durable Tables
        </text>
      </svg>
    </div>
  );
}
