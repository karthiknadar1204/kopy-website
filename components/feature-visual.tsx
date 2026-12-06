import type { ReactNode } from "react";
import { DemoSymbol } from "./demo-symbol";
import { Icon } from "./icon";
import { sampleFile, sampleText } from "@/lib/demo";
import type { features } from "@/lib/home";
import styles from "./feature-visual.module.css";

type FeatureKind = (typeof features)[number]["symbol"];

export function FeatureVisual({ kind }: { kind: FeatureKind }) {
  const illustrations = {
    shelf: (
      <div className={styles.handoff}>
        <div className={styles.paper}>
          <DemoSymbol name="file" size={29} />
          <span>Studio notes.</span>
          <small>PDF</small>
        </div>
        <div className={styles.stack}>
          <span className={styles.stackMark}>
            <DemoSymbol name="stack" size={22} />
          </span>
          <div>
            <strong>2 items</strong>
            <span>{sampleFile}</span>
            <span>Moodboard.png</span>
          </div>
          <DemoSymbol name="chevron" size={16} />
        </div>
        <svg
          className={styles.pointer}
          width="25"
          height="30"
          viewBox="0 0 25 30"
        >
          <path
            d="m3 2 18 15-9 1-4 9Z"
            fill="#24282f"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    search: (
      <div className={styles.history}>
        <div className={styles.search}>
          <DemoSymbol name="search" size={17} />
          <span>studio</span>
          <span className={styles.caret} />
        </div>
        <div className={styles.historyRow}>
          <DemoSymbol name="link" size={23} />
          <div>
            <strong>Studio inspiration</strong>
            <small>Saved link</small>
          </div>
          <DemoSymbol name="preview" size={16} />
        </div>
        <div className={styles.historyRow}>
          <DemoSymbol name="file" size={23} />
          <div>
            <strong>{sampleFile}</strong>
            <small>PDF document</small>
          </div>
          <DemoSymbol name="preview" size={16} />
        </div>
      </div>
    ),
    text: (
      <div className={styles.snippet}>
        <div className={styles.snippetHeader}>
          <DemoSymbol name="text" size={20} />
          <span>Studio notes</span>
          <DemoSymbol name="pin" size={17} />
        </div>
        <p>{sampleText}</p>
        <div className={styles.snippetFooter}>
          <span>Pinned</span>
          <span>
            <DemoSymbol name="copy" size={15} /> Copy
          </span>
        </div>
      </div>
    ),
    undo: (
      <div className={styles.recovery}>
        <div className={styles.recovered}>
          <DemoSymbol name="image" size={23} />
          <div>
            <strong>Studio moodboard.png</strong>
            <small>Back where you left it.</small>
          </div>
        </div>
        <div className={styles.toast}>
          <Icon name="undo" size={18} />
          <span>Item deleted</span>
          <strong>Undo</strong>
        </div>
      </div>
    ),
  } satisfies Record<FeatureKind, ReactNode>;

  return (
    <div className={styles.visual} data-kind={kind} aria-hidden="true">
      {illustrations[kind]}
    </div>
  );
}
