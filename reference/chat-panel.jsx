// Chat panel — message list, quick replies, composer

const { useState, useEffect, useRef } = React;

function Avatar({ kind }) {
  if (kind === "bot") return <div className="avatar bot">A</div>;
  return <div className="avatar usr">Y</div>;
}

function Bubble({ from, label, children }) {
  return (
    <div className={`row ${from === "user" ? "user" : ""}`}>
      {from === "bot" && <Avatar kind="bot" />}
      <div className={`bubble ${from === "user" ? "usr" : "bot"}`}>
        {label && <div className="label">{label}</div>}
        {children}
      </div>
      {from === "user" && <Avatar kind="usr" />}
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="row">
      <Avatar kind="bot" />
      <div className="bubble bot" style={{ padding: "14px 20px" }}>
        <div className="typing"><span /><span /><span /></div>
      </div>
    </div>
  );
}

function QuickReplies({ replies, onPick }) {
  return (
    <div className="replies">
      {replies.map((r) => (
        <button key={r} className="reply" onClick={() => onPick(r)}>
          {r}<span className="arrow">→</span>
        </button>
      ))}
    </div>
  );
}

function AssetCardInline({ onOpen }) {
  return (
    <div className="asset-card" onClick={onOpen}>
      <div className="asset-thumb">
        <div className="ig-art" style={{ inset: 0, position: "absolute" }}>
          <div className="gridlines" />
        </div>
      </div>
      <div className="asset-meta">
        <div className="t">Atelier No. 07</div>
        <div className="s">Editorial · 1:1</div>
      </div>
      <div className="open">Open canvas →</div>
    </div>
  );
}

function ChatPanel({
  messages,
  onSend,
  onPickReply,
  isTyping,
  composerDisabled,
  composerHint,
  onOpenCanvas,
}) {
  const [draft, setDraft] = useState("");
  const scrollRef = useRef(null);
  const taRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = (e) => {
    e?.preventDefault?.();
    const v = draft.trim();
    if (!v) return;
    onSend(v);
    setDraft("");
    if (taRef.current) taRef.current.style.height = "auto";
  };

  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const onInput = (e) => {
    setDraft(e.target.value);
    const ta = taRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = Math.min(ta.scrollHeight, 140) + "px";
    }
  };

  // Find last bot message with replies (only show on the latest)
  const lastBotIdx = (() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].from === "bot" && messages[i].replies) return i;
    }
    return -1;
  })();

  return (
    <div className="chat-panel">
      <div className="chat-scroll" ref={scrollRef}>
        <div className="chat-inner">
          <div className="intro">
            <div className="intro-eyebrow">Atelier · Persona Studio</div>
            <h1 className="intro-title">Crafting one <em>person</em>,<br/>one perfect moment.</h1>
            <p className="intro-sub">대화를 통해 한 명의 가상 페르소나를 그리고,<br/>그 사람의 마음을 움직일 한 문장과 한 장면을 함께 만듭니다.</p>
            <div className="intro-rule" />
          </div>

          {messages.map((m, i) => (
            <React.Fragment key={i}>
              <Bubble from={m.from} label={m.label}>
                {m.text.split("\n").map((line, idx) => <p key={idx}>{line}</p>)}
              </Bubble>
              {m.asset && <AssetCardInline onOpen={onOpenCanvas} />}
              {m.from === "bot" && m.replies && i === lastBotIdx && !isTyping && (
                <QuickReplies replies={m.replies} onPick={onPickReply} />
              )}
            </React.Fragment>
          ))}

          {isTyping && <TypingBubble />}
        </div>
      </div>

      <div className="composer-wrap">
        <form className="composer" onSubmit={handleSubmit}>
          <textarea
            ref={taRef}
            value={draft}
            onChange={onInput}
            onKeyDown={onKey}
            placeholder={composerDisabled ? "잠시만요, Atelier가 다음 단계를 준비 중이에요…" : "메시지를 입력하거나 위의 답변을 골라주세요"}
            rows={1}
            disabled={composerDisabled}
          />
          <button type="submit" className="send-btn" disabled={composerDisabled || !draft.trim()} aria-label="send">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8L14 2L8 14L7 9L2 8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>
        <div className="composer-hint">
          <span><span className="kbd">↵</span> 전송</span>
          <span className="sep" />
          <span>{composerHint || "Shift + ↵ 줄바꿈"}</span>
          <span className="sep" />
          <span style={{ marginLeft: "auto" }}>Atelier v1.0 · Curated for one</span>
        </div>
      </div>
    </div>
  );
}

window.ChatPanel = ChatPanel;
