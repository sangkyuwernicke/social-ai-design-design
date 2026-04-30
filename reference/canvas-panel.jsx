// Canvas panel — Persona card + generated assets

const { useState: useStateC, useEffect: useEffectC } = React;

function PersonaCard({ p, traits }) {
  return (
    <div className="persona-card fade-in">
      <div className="persona-head">
        <div className="persona-portrait">{p.name[0]}</div>
        <div>
          <h3 className="persona-name">{p.nameKo}, <em>{p.name}</em></h3>
          <div className="persona-role">{p.role} · {p.age}</div>
        </div>
      </div>

      <div className="persona-attrs">
        <div className="attr">
          <div className="k">Lives in</div>
          <div className="v serif">{p.city}</div>
        </div>
        <div className="attr">
          <div className="k">Occupation</div>
          <div className="v">{p.occupation}</div>
        </div>
        <div className="attr">
          <div className="k">Income</div>
          <div className="v">{p.income}</div>
        </div>
        <div className="attr">
          <div className="k">Household</div>
          <div className="v">{p.status}</div>
        </div>
        <div className="attr" style={{ gridColumn: "1 / -1", borderRight: 0 }}>
          <div className="k">Defining tension</div>
          <div className="v" style={{ fontWeight: 400, lineHeight: 1.55 }}>
            <strong style={{ color: "var(--rouge)" }}>Pain.</strong> {p.pain}
            <br/>
            <strong style={{ color: "var(--forest)" }}>Desire.</strong> {p.desire}
          </div>
        </div>
      </div>

      <div className="chips">
        {(Array.isArray(traits.values) ? traits.values : p.values).map((v) => <span key={v} className="chip gold">{v}</span>)}
        {p.habits.map((v) => <span key={v} className="chip">{v}</span>)}
      </div>

      <div className="persona-quote">
        <span className="q">{p.quote}</span>
        <span className="a">— Persona voice, {p.nameKo}</span>
      </div>
    </div>
  );
}

function InstagramVisual({ variant, isLoading }) {
  if (isLoading) {
    return (
      <div className="ig-image">
        <div className="ig-art is-loading">
          <div className="label-cap">Atelier · Generating</div>
          <div className="headline">composing visual… 0{Math.floor(Math.random()*9)+1} / 03</div>
          <div className="seal">∞</div>
        </div>
      </div>
    );
  }
  return (
    <div className="ig-image">
      <div className="ig-art" style={{ background: variant.bg }}>
        <div className="gridlines" />
        <div className="label-cap" style={{ color: variant.accent }}>{variant.label_cap}</div>
        <div className="seal" style={{ borderColor: variant.accent, color: variant.accent }}>{variant.seal}</div>
        <div className="headline">
          <em style={{ color: variant.accent }}>{variant.headline.ko}</em>
          <div style={{ fontSize: "0.55em", marginTop: 8, fontStyle: "italic", opacity: 0.7, color: variant.accent }}>{variant.headline.en}</div>
        </div>
        <div className="footer" style={{ color: variant.accent }}>
          <span>@atelier.studio</span>
          <span>No. {variant.seal}</span>
        </div>
      </div>
    </div>
  );
}

function CanvasPanel({
  open,
  step,        // 'persona' | 'assets' | 'review' | 'posted'
  traits,
  variantIndex,
  setVariantIndex,
  isGenerating,
  onApprove,
  onRegenerate,
  caption,
  setCaption,
  onClose,
}) {
  const [tab, setTab] = useStateC("persona"); // persona | assets

  useEffectC(() => {
    if (step === "assets" || step === "review" || step === "posted") setTab("assets");
    else setTab("persona");
  }, [step]);

  if (!open) return null;
  const variant = ASSET_VARIANTS[variantIndex];

  return (
    <aside className="canvas-panel fade-in">
      <div className="canvas-head">
        <div className="title">
          <h2>Canvas <em>·</em> Live</h2>
          <span className="sub">Persona Studio</span>
        </div>
        <div className="actions">
          <button className={`canvas-tab ${tab==='persona'?'is-active':''}`} onClick={()=>setTab('persona')}>Persona</button>
          <button className={`canvas-tab ${tab==='assets'?'is-active':''}`} onClick={()=>setTab('assets')} disabled={step==='persona'} style={step==='persona'?{opacity:.4, cursor:'not-allowed'}:{}}>Creative</button>
          <button className="icon-btn" onClick={onClose} style={{ marginLeft: 6, padding: "6px 10px" }} aria-label="close">
            <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 2 L10 10 M10 2 L2 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </button>
        </div>
      </div>

      <div className="canvas-body">
        {tab === "persona" && (
          step === "persona" && Object.keys(traits).length === 0 ? (
            <div className="canvas-empty">
              <div className="glyph">A</div>
              <div className="t">Persona is forming…</div>
              <div className="s">대화를 이어가면 이 자리에 페르소나 카드가 차곡차곡 그려져요.</div>
            </div>
          ) : (
            <>
              <div className="section-head">
                <div className="t"><span className="num">i.</span> The <em>Persona</em></div>
                <div className="meta">{Object.keys(traits).length} / 4 traits</div>
              </div>
              <PersonaCard p={PERSONA} traits={traits} />
            </>
          )
        )}

        {tab === "assets" && (
          <>
            <div className="canvas-section">
              <div className="section-head">
                <div className="t"><span className="num">ii.</span> One-line <em>Hook</em></div>
                <div className="meta">KO · EN</div>
              </div>
              <div className="copy-block">
                <div className="copy-lang">한국어</div>
                <p className="copy-ko"><em>{variant.headline.ko}</em></p>
                <div className="copy-divider" />
                <div className="copy-lang">English</div>
                <p className="copy-en">{variant.headline.en}</p>
              </div>
            </div>

            <div className="canvas-section">
              <div className="section-head">
                <div className="t"><span className="num">iii.</span> Instagram <em>Visual</em></div>
                <div className="meta">1080 × 1080 · feed</div>
              </div>
              <div className="ig-frame">
                <div className="ig-head">
                  <div className="av"><div className="inner">A</div></div>
                  <div className="who">atelier.studio<span className="verified">✓</span></div>
                  <div className="more">···</div>
                </div>
                <InstagramVisual variant={variant} isLoading={isGenerating} />
                <div className="ig-actions">
                  <span>♡</span><span>💬</span><span>↗</span>
                  <span className="bookmark">▢</span>
                </div>
                <div className="ig-likes">2,148 likes</div>
                <div className="ig-caption">
                  <b>atelier.studio</b> {caption} <span className="tag">#아뜰리에 #큐레이션 #한남동</span>
                </div>
                <div className="ig-when">2 minutes ago</div>
              </div>

              <div className="variants">
                {ASSET_VARIANTS.map((v, i) => (
                  <button key={v.id} className={`variant ${i===variantIndex?'is-active':''}`} onClick={()=>setVariantIndex(i)}>
                    <div className="mini" style={{ background: v.bg }} />
                    <div className="vlabel">{v.label}</div>
                  </button>
                ))}
              </div>

              <div className="cap-edit">
                <textarea value={caption} onChange={(e)=>setCaption(e.target.value)} />
                <div className="cap-edit-foot">
                  <span>Caption draft · {caption.length} / 220</span>
                  <span>Atelier auto-tagged</span>
                </div>
              </div>
            </div>

            {step === "review" && (
              <div className="approval-bar fade-in">
                <div className="t">
                  이 자료, 마음에 드시나요?
                  <small>승인하면 인스타그램에 바로 게시됩니다.</small>
                </div>
                <button className="btn btn-ghost" onClick={onRegenerate}>↻ 다시 만들기</button>
                <button className="btn btn-gold" onClick={onApprove}>승인하고 게시 →</button>
              </div>
            )}

            {step === "posted" && (
              <div className="posted fade-in">
                <div className="glyph">✓</div>
                <div className="t">Posted to Instagram</div>
                <div className="s">@atelier.studio · just now</div>
                <div className="url">instagram.com/p/atelier-no-{variant.seal.toLowerCase()}</div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="canvas-toolbar">
        <div className="left">
          <span className="live" />
          <span>Live preview · synced to chat</span>
        </div>
        <button className="tlbtn">⤓ PNG</button>
        <button className="tlbtn">⎘ Caption</button>
        <button className="tlbtn primary" disabled={step!=='review'} onClick={onApprove} style={step!=='review'?{opacity:.4, cursor:'not-allowed'}:{}}>Approve & Post</button>
      </div>
    </aside>
  );
}

window.CanvasPanel = CanvasPanel;
