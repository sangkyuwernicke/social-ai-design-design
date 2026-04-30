// Main app — wires chat conversation flow to canvas state.

const { useState: useStateA, useEffect: useEffectA } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#B89968",
  "forest": "#1F4A38",
  "panelOpenByDefault": false
}/*EDITMODE-END*/;

function Stepper({ step }) {
  const steps = [
    { k: "persona",  n: "I",   t: "Persona" },
    { k: "assets",   n: "II",  t: "Creative" },
    { k: "review",   n: "III", t: "Approve" },
    { k: "posted",   n: "IV",  t: "Posted" },
  ];
  const order = ["persona", "assets", "review", "posted"];
  const cur = order.indexOf(step);

  return (
    <div className="stepper">
      {steps.map((s, i) => (
        <React.Fragment key={s.k}>
          {i > 0 && <span className="step-bar" />}
          <span className={`step ${i===cur?'is-active':''} ${i<cur?'is-done':''}`}>
            <span className="step-num">{s.n}.</span>
            <span>{s.t}</span>
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

function App() {
  const [tweaks, setTweak] = (window.useTweaks ? window.useTweaks(TWEAK_DEFAULTS) : [TWEAK_DEFAULTS, () => {}]);

  const [messages, setMessages] = useStateA(() => ([
    { from: "bot", label: CONVERSATION[0].bot.label, text: CONVERSATION[0].bot.text, replies: CONVERSATION[0].replies },
  ]));
  const [stepIdx, setStepIdx] = useStateA(0);   // index into CONVERSATION
  const [isTyping, setIsTyping] = useStateA(false);
  const [traits, setTraits] = useStateA({});
  const [phase, setPhase] = useStateA("persona"); // persona | assets | review | posted
  const [canvasOpen, setCanvasOpen] = useStateA(tweaks.panelOpenByDefault || false);
  const [variantIndex, setVariantIndex] = useStateA(0);
  const [isGenerating, setIsGenerating] = useStateA(false);
  const [caption, setCaption] = useStateA(ASSET_VARIANTS[0].caption);
  const [regenCount, setRegenCount] = useStateA(0);

  // keep caption synced with variant
  useEffectA(() => {
    setCaption(ASSET_VARIANTS[variantIndex].caption);
  }, [variantIndex]);

  // open canvas automatically once persona starts forming
  useEffectA(() => {
    if (Object.keys(traits).length >= 1 && !canvasOpen) {
      setTimeout(() => setCanvasOpen(true), 350);
    }
  }, [traits]);

  const pushBot = (msg, delay = 700) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { from: "bot", ...msg }]);
    }, delay);
  };

  const handleUser = (text) => {
    setMessages((prev) => [...prev, { from: "user", text }]);

    // store trait
    const cur = CONVERSATION[stepIdx];
    if (cur) {
      setTraits((t) => ({ ...t, [cur.id]: text }));
    }

    const next = stepIdx + 1;
    if (next < CONVERSATION.length) {
      setStepIdx(next);
      const nx = CONVERSATION[next];
      pushBot({ label: nx.bot.label, text: nx.bot.text, replies: nx.replies }, 850);
    } else {
      // conversation done — generate assets
      setStepIdx(next);
      setPhase("assets");
      setIsGenerating(true);
      pushBot({
        label: "STUDIO",
        text: "완벽해요. 4개의 단서로 페르소나가 완성됐어요.\n이제 이 분만을 위한 한 문장과 인스타그램 비주얼을 짓고 있어요.",
      }, 700);
      setTimeout(() => {
        setIsGenerating(false);
        setPhase("review");
        pushBot({
          label: "PROOF",
          text: "오른쪽 캔버스에 결과를 펼쳐두었어요.\n마음에 드시면 ‘승인하고 게시’를, 아니면 ‘다시 만들기’를 눌러주세요.",
          asset: true,
        }, 600);
      }, 2600);
    }
  };

  const handleRegenerate = () => {
    setIsGenerating(true);
    setRegenCount((c) => c + 1);
    setMessages((prev) => [...prev, { from: "user", text: "다른 느낌으로 다시 만들어줘." }]);
    pushBot({
      label: "STUDIO",
      text: "톤을 살짝 바꿔서 다시 그려볼게요. 한 박자만 주세요.",
    }, 500);
    setTimeout(() => {
      const nextIdx = (variantIndex + 1) % ASSET_VARIANTS.length;
      setVariantIndex(nextIdx);
      setIsGenerating(false);
      pushBot({
        label: "PROOF",
        text: `「${ASSET_VARIANTS[nextIdx].label}」 방향으로 다시 그려봤어요. 어떠세요?`,
      }, 400);
    }, 2200);
  };

  const handleApprove = () => {
    setMessages((prev) => [...prev, { from: "user", text: "좋아요. 이걸로 게시해주세요." }]);
    pushBot({
      label: "PUBLISH",
      text: "게시 중입니다… @atelier.studio 피드에 올라갔어요. 첫 좋아요는 1분 안에 도착할 거예요. 🤍",
    }, 700);
    setTimeout(() => setPhase("posted"), 1400);
  };

  const composerHint =
    phase === "persona" ? `${Object.keys(traits).length} / 4 traits` :
    phase === "assets" ? "Studio is composing…" :
    phase === "review" ? "Approve or regenerate" :
    "Published";

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">A</div>
          <div className="brand-name">Atelier<em>·</em></div>
          <div className="brand-tag">Persona Studio</div>
        </div>
        <div className="topbar-right">
          <Stepper step={phase} />
          <button
            className={`icon-btn ${canvasOpen ? 'is-on' : ''}`}
            onClick={() => setCanvasOpen((v) => !v)}
            style={{ marginLeft: 16 }}
          >
            <span className="dot" style={canvasOpen ? { background: "var(--gold-soft)" } : {}} />
            {canvasOpen ? "Hide canvas" : "Show canvas"}
          </button>
        </div>
      </header>

      <div className={`workspace ${canvasOpen ? 'is-canvas-open' : ''}`}>
        <ChatPanel
          messages={messages}
          onSend={handleUser}
          onPickReply={handleUser}
          isTyping={isTyping}
          composerDisabled={isTyping || phase==='posted'}
          composerHint={composerHint}
          onOpenCanvas={() => setCanvasOpen(true)}
        />

        <CanvasPanel
          open={canvasOpen}
          step={phase}
          traits={traits}
          variantIndex={variantIndex}
          setVariantIndex={setVariantIndex}
          isGenerating={isGenerating}
          onApprove={handleApprove}
          onRegenerate={handleRegenerate}
          caption={caption}
          setCaption={setCaption}
          onClose={() => setCanvasOpen(false)}
        />

        {!canvasOpen && (phase === 'review' || phase === 'assets' || phase === 'posted') && (
          <button className="float-toggle" onClick={() => setCanvasOpen(true)}>
            <span className="pulse" />
            View creative
          </button>
        )}
      </div>

      {window.TweaksPanel && (
        <window.TweaksPanel title="Atelier · Tweaks">
          <window.TweakSection title="Brand">
            <window.TweakColor label="Forest" value={tweaks.forest} onChange={(v) => { setTweak('forest', v); document.documentElement.style.setProperty('--forest', v); }} />
            <window.TweakColor label="Gold" value={tweaks.accent} onChange={(v) => { setTweak('accent', v); document.documentElement.style.setProperty('--gold', v); }} />
          </window.TweakSection>
          <window.TweakSection title="Layout">
            <window.TweakToggle label="Open canvas by default" value={tweaks.panelOpenByDefault} onChange={(v) => setTweak('panelOpenByDefault', v)} />
          </window.TweakSection>
          <window.TweakSection title="Demo">
            <window.TweakButton label="Restart conversation" onClick={() => location.reload()} />
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
