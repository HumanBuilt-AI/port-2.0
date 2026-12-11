import { SectionBadge } from "@/components/SectionBadge";
import Link from "next/link";
import { BriefHeading } from "@/components/BriefHeading";

// the brand picker: key, name, what it is, and three colours from its tokens file
const PICKS = [
  { k: "chipotle", name: "Chipotle", kind: "Burrito offer", sw: ["#A63C39", "#3B1F14", "#F6EFE6"] },
  { k: "lateplate", name: "Late Plate", kind: "Food delivery", sw: ["#C8402A", "#E9B23A", "#F3EDE2"] },
  { k: "alibi", name: "The Alibi", kind: "Hotel check-in", sw: ["#17152B", "#B9A58A", "#AA390F"] },
] as const;

/* Each screen starts as the same generic app and changes as the brand files switch on (story-motion.js
   toggles .tokens/.guard/.comps/.open on every .screen). Text with data-v/-c/-o swaps for the voice,
   components and opened states; data-g is the generic copy. */
function ChipotleScreen() {
  return (
    <div className="screen" data-brand="chipotle">
      <div className="s-top"><span className="s-gen">FreeEats</span><img className="s-logo ch-lockup" src="/brief/chipotle-lockup.webp" alt="Chipotle Mexican Grill" width={196} height={66} /></div>
      <div className="timer">Offer ends in 04:59:12</div>
      <div className="t" data-g="Claim your FREE burrito today!" data-v="Our doors are closed.">Claim your FREE burrito today!</div>
      <p className="s-note" data-g="Valid at participating locations." data-v="But a free burrito is on us.">Valid at participating locations.</p>
      <div className="code"><span data-g="Your coupon" data-v="Texted RAINCHECK?">Your coupon</span><b data-g="FREEBURRITO" data-v="One burrito">FREEBURRITO</b><span data-g="Show this at checkout" data-v="Saved to your phone">Show this at checkout</span></div>
      <p className="ch-why">We’re closing all stores for a nationwide food safety training. Texted? Tap below to add your free burrito to your wallet.</p>
      <div className="ch-art" aria-hidden="true"><img src="/brief/chipotle-closed.webp" alt="" loading="lazy" /><img className="ch-open" src="/brief/chipotle-reveal.webp" alt="" loading="lazy" /></div>
      <div className="promo">Add chips &amp; guac for $3.99! <span>Add</span></div>
      <div className="rate">Rate this offer ★★★★★</div>
      <button type="button" className="cta"><i className="ring"></i><span data-g="Claim offer" data-v="Add to Apple Wallet" data-c="Hold to unwrap" data-o="Unwrapped">Claim offer</span></button>
    </div>
  );
}

const LP_MAP_V = [30, 78, 126, 174, 222, 262];
const LP_MAP_H = [20, 52, 84, 116];
function LatePlateScreen() {
  return (
    <div className="screen" data-brand="lateplate" hidden>
      <div className="s-top"><span className="s-gen">FoodNow</span><span className="s-logo lp-logo">late<em>/</em>plate</span><span className="s-time" data-g="11:52 PM" data-o="12:01 AM">11:52 PM</span></div>
      <div className="lp-map" aria-hidden="true">
        <svg viewBox="0 0 278 131" preserveAspectRatio="xMidYMid slice">
          <g stroke="#3A3832" strokeWidth="1">
            {LP_MAP_H.map((y) => <line key={"h" + y} x1="0" x2="278" y1={y + 0.5} y2={y + 0.5} />)}
            {LP_MAP_V.map((x) => <line key={"v" + x} y1="0" y2="131" x1={x + 0.5} x2={x + 0.5} />)}
          </g>
          <line x1="0" y1="131" x2="150" y2="0" stroke="#4A473F" strokeWidth="5" />
          <path d="M30.5 116.5 H126.5 V52.5 H222.5 V20.5" fill="none" stroke="#E9B23A" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="216.5" y="14.5" width="12" height="12" fill="#C8402A" />
          <circle cx="30.5" cy="116.5" r="3.5" fill="#F3EDE2" />
          <circle className="lp-dee" cx="0" cy="0" r="5" fill="#E9B23A" />
        </svg>
        <span className="lp-eta">Dee · <b data-g="2 blocks out" data-o="at your door">2 blocks out</b></span>
      </div>
      <div className="t" data-g="Your order is on the way!" data-v="Dee’s got your pie." data-c="Almost there." data-o="Door’s open. Food’s up.">Your order is on the way!</div>
      <p className="s-note" data-g="Estimated arrival: 25–35 min" data-v="Tavern cut, extra crispy. About twelve minutes, give or take a Brown Line train." data-c="Two blocks out. Your buzzer’s hooked up." data-o="She’s on the stairs.">Estimated arrival: 25–35 min</p>
      <div className="code"><span data-g="Order #48213" data-v="From Nico’s on Lincoln">Order #48213</span><b data-g="1 item" data-v="One large sausage">1 item</b><span data-g="Large pizza · $21.40" data-v="Leaving the oven now">Large pizza · $21.40</span></div>
      <div className="lp-ticket" aria-label="Kitchen ticket: Nico’s number 27, one large sausage, tavern cut, extra crispy, no ranch, for apartment 3R">
        <div className="r big"><span>NICO’S</span><span>#27</span></div><hr />
        <div className="r"><span>1 LG SAUSAGE</span><span>TAVERN</span></div><div>EXTRA CRISPY</div><div>NO RANCH. WE KNOW.</div><hr />
        <div className="r"><span>FOR</span><span>APT 3R</span></div>
      </div>
      <div className="promo">Add a drink for $1.99! <span>Add</span></div>
      <div className="rate">Rate your driver ★★★★★</div>
      <button type="button" className="cta"><i className="ring"></i><span data-g="Track order" data-v="Track delivery" data-c="Hold to buzz her in" data-o="Buzzed in">Track order</span></button>
    </div>
  );
}

function AlibiScreen() {
  return (
    <div className="screen" data-brand="alibi" hidden>
      <div className="s-top"><span className="s-gen">Grand Hotel</span><svg className="s-logo" viewBox="30 50 250 192" aria-hidden="true"><g fill="currentColor" fillRule="evenodd"><path id="the-t" d="M41 90 C53 87 65 81 71 73 L71 89 L83 89 L83 90 L71 90 L71 133 C71 141 75 144 83 140 C79 145 74 147 67 147 C55 147 49 141 49 130 L49 91 Z" /><path id="the-h" d="M82 65 L110 57 L110 101 C114 92 122 87 130 87 C142 87 149 94 149 107 L149 132 C149 134 150 135 151 135 C141 134 135 143 127 146 L127 106 C127 98 125 94 120 94 C116 94 112 98 110 104 L110 134 C110 143 101 147 82 146 C88 145 89 141 89 134 L89 76 C89 69 88 66 82 65 Z" /><path id="the-e" d="M174 113 C173 126 181 135 193 135 C201 135 207 132 211 125 C208 139 198 147 183 147 C165 147 154 135 154 118 C154 100 168 87 185 87 C198 87 209 94 209 103 C209 111 200 114 187 114 Z M174 112 L182 112 C190 112 193 108 193 101 C193 93 190 88 185 88 C179 88 175 98 174 112 Z" /><path id="alibi-a" d="M63 185 C63 192 59 196 53 196 C48 196 45 193 45 189 C45 180 58 172 73 172 C92 172 102 180 102 195 L102 222 C102 230 104 234 110 234 L94 234 C85 234 80 230 80 220 C75 230 68 235 58 235 C47 235 39 229 39 219 C39 208 48 203 62 200 C75 197 80 194 80 184 C80 177 78 173 73 173 C67 173 63 179 63 185 Z M80 192 C78 197 75 199 70 201 C63 206 60 210 60 217 C60 224 63 228 68 228 C73 228 77 224 80 218 Z" /><path id="alibi-l" d="M104 151 L133 143 L133 222 C133 230 134 233 140 234 L104 234 C110 233 112 230 112 222 L112 162 C112 155 110 152 104 151 Z" /><path id="alibi-i-one-dot" d="M143 156 C150 159 158 158 165 154 C165 164 161 169 154 169 C147 169 143 165 143 156 Z" /><path id="alibi-i-one" d="M136 179 L165 172 L165 222 C165 230 166 233 172 234 L137 234 C143 233 144 230 144 222 L144 189 C144 182 142 180 136 179 Z" /><path id="alibi-b" d="M173 153 L196 144 L196 185 C200 177 207 172 215 172 C230 172 239 184 239 201 C239 221 225 235 205 235 C193 235 182 229 175 222 L175 163 C175 157 175 154 173 153 Z M196 189 L196 221 C196 230 199 234 205 234 C213 234 218 223 218 206 C218 189 213 179 206 179 C202 179 198 183 196 189 Z" /><path id="alibi-i-two" d="M237 179 L266 172 L266 222 C266 230 267 233 272 234 L238 234 C244 233 245 230 245 222 L245 190 C245 183 243 180 237 179 Z" /></g><circle cx="254.5" cy="157.8" r="11.7" fill="#AA390F" /></svg><span className="s-time">21:40</span></div>
      <div className="s-photo" style={{ backgroundImage: "url(/alibi/room.jpg)" }}><i className="door l"></i><i className="door r"></i><span className="s-hint" aria-hidden="true">No. 7</span></div>
      <div className="t" data-g="Welcome! Check in now" data-v="Good evening, Ms. Hart." data-o="Welcome in, Ms. Hart.">Welcome! Check in now</div>
      <p className="s-note" data-g="Your room is ready for check-in." data-v="Your room is ready. We never saw you." data-o="Room Seven, third floor. Nobody saw a thing.">Your room is ready for check-in.</p>
      <div className="code"><span data-g="Room number" data-v="Your room">Room number</span><b data-g="412" data-v="Seven">412</b><span data-g="Check-out: 11:00 AM" data-v="Late checkout, already sorted">Check-out: 11:00 AM</span></div>
      <div className="s-key"><span className="k-dot"></span><span className="k-l">Room<b>Seven</b></span><span className="k-r">Floor 3<br />Out by 1 pm</span><svg className="k-nfc" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7 a7 7 0 0 1 0 10 M12 4.5 a11 11 0 0 1 0 15 M16 2 a15 15 0 0 1 0 20" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg></div>
      <div className="promo">Upgrade to a suite for $49! <span>Upgrade</span></div>
      <div className="rate">Rate your booking experience ★★★★★</div>
      <button type="button" className="cta"><i className="ring"></i><span data-g="Check in" data-v="Take me upstairs" data-c="Hold to open" data-o="You’re in">Check in</span></button>
    </div>
  );
}
/** Same prompt, better brief: brand files switch on and a generic app becomes Chipotle, Late Plate or The Alibi. */
export function BrandSection() {
  return (
    <>
      {/* BRAND SYSTEM */}
        <section className="pin brand" id="brand" aria-labelledby="brand-h">
          <div className="stage">
            <div className="in grid">
              <div>
                <SectionBadge num="03" label="The brief" onDark />
                <BriefHeading />
                <p className="brief">Same prompt, same AI. The only thing that changes is what the agent can read. Each brand file adds a little more taste, until generic turns into something that feels like it belongs.</p>
                <div className="folders">
                  <div className="folder people">
                    <h4>brand/for-people</h4>
                    <ul><li><span className="sw"></span>Brand-Guidelines.pdf</li><li><span className="sw"></span>Launch-Deck.pdf</li><li><span className="sw"></span>Photo-Library/</li></ul>
                  </div>
                  <div className="folder agents">
                    <h4>brand/for-agents</h4>
                    <ul id="files">
                      <li data-k="readme"><span className="sw"></span><span>README.md<small>which file to open for which job</small></span></li>
                      <li data-k="tokens"><span className="sw"></span><span>tokens.json<small>colour, type, corners, spacing</small></span></li>
                      <li data-k="voice"><span className="sw"></span><span>voice.yaml<small>tone, and why</small></span></li>
                      <li data-k="guard"><span className="sw"></span><span>guardrails.yaml<small>what a screen may never do</small></span></li>
                      <li data-k="comps"><span className="sw"></span><span>components/<small>real parts from the product</small></span></li>
                    </ul>
                  </div>
                </div>
                <div className="brand-foot">
                  <span className="foot" data-for="chipotle"><span className="tag"><i></i>real brand</span> <span>Chipotle is real, and so is the last screen: the RAINCHECK page I designed at Vibes. <Link href="/work/chipotle-raincheck">See the case study</Link></span></span>
                  <span className="foot" data-for="lateplate" hidden><span className="tag"><i></i>made-up brand</span> <span>Late Plate is made up, but I designed it. The idea is real: set the system up once and every agent starts on brand.</span></span>
                  <span className="foot" data-for="alibi" hidden><span className="tag"><i></i>made-up brand</span> <span>The Alibi is made up, but I designed it. The idea is real: set the system up once and every agent starts on brand.</span></span>
                </div>
              </div>
              <div className="phone-col">
                <div className="brief-pick">
                  <p className="bp-lede" id="bp-lede">Pick a brand. Same prompt, only the files change.</p>
                  <div className="bp-opts" role="group" aria-labelledby="bp-lede">
                    {PICKS.map((o) => (
                      <button key={o.k} type="button" data-pick={o.k} aria-pressed={o.k === "chipotle"}>
                        <span className="bp-sw" aria-hidden="true">{o.sw.map((c) => <i key={c} style={{ background: c }} />)}</span>
                        <span className="bp-name">{o.name}</span>
                        <span className="bp-kind">{o.kind}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="phone" id="bphone" aria-label="Phone mockup of a free burrito offer" role="group">
                  <ChipotleScreen />
                  <LatePlateScreen />
                  <AlibiScreen />
                </div>
              </div>
            </div>
          </div>
        </section>


    </>
  );
}
