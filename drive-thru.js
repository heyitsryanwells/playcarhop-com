// The drive-thru on playcarhop.com: generated customers drive up to the window,
// wave, and drive off, one after another, each in a different car.
//
// A port of the app's rules for how customers and cars look (CustomerLook and
// VehicleLook) and of its drive-up and drive-away motion, with the app's own
// cut-paper art from art.js. When the scene's weather has falling snow (art.js's
// snow), flakes drift down slowly in front of it all. With Reduce Motion it shows
// one still frame, the snow included.
(() => {
  "use strict";
  const A = window.CARHOP_ART;
  const carG = document.getElementById("car");
  const puffG = document.getElementById("puffs");
  if (!A || !carG || !puffG) return;

  const C = A.colours;
  const [WX0, , WX1] = A.scene.window;
  const GROUND = A.scene.ground;
  const K = 1.2;                         // the cars' size outside, as in the app
  const RIGHT = A.scene.size[0];

  // --- Chance (like the app's chance, pick and weighted) -----------------------------------
  const chance = p => Math.random() < p;
  const pick = list => list[Math.floor(Math.random() * list.length)];
  function weighted(options) {
    let roll = Math.random() * options.reduce((sum, [, w]) => sum + w, 0);
    for (const [value, w] of options) {
      if (roll < w) return value;
      roll -= w;
    }
    return options[options.length - 1][0];
  }

  // --- Customers ----------------------------------------------------------------------------
  const STYLES = {
    male: [["short", 4], ["swept", 4], ["curly", 2], ["bald", 1], ["ponytail", 1]],
    female: [["ponytail", 3], ["bob", 3], ["pigtails", 2], ["curly", 2], ["bun", 2], ["short", 1], ["swept", 1]],
  };
  const SHIRTS = ["cheese", "terracotta", "lettuce", "mug", "pink", "navy", "sky", "plum", "orange"];
  const HAIR_TIES = ["sky", "cherry", "cheese", "pink", "lettuce"];
  const CAPS = [["sky", "cap"], ["terracotta", "boxDark"], ["lettuce", "lettuceDark"]];
  const BOW_TIES = ["terracotta", "sky", "cheese", "plum"];
  const BACK_PIECES = ["pigtails", "ponytail", "bob", "curly", "bun"];

  function randomLook() {
    const gender = chance(0.5) ? "female" : "male";
    const style = weighted(STYLES[gender]);
    const hair = [["hairDark", 5], ["hairBrown", 5], ["hairBlack", 4], ["hairBlond", 3], ["tea", 2]];
    if (style !== "pigtails" && style !== "ponytail") hair.push(["hairGray", style === "bald" ? 8 : 2]);
    const shirt = pick(SHIRTS);
    const look = { gender, style, shirt, skin: pick("ABCDEFG"), hair: weighted(hair) };
    if (gender === "male" && ["short", "swept", "curly", "bald"].includes(style) && chance(0.4)) {
      look.facialHair = chance(0.55) ? "beard" : "mustache";
    }
    if (["short", "swept", "ponytail"].includes(style) && chance(0.2)) {       // never the shirt's colour
      look.cap = pick(CAPS.filter(([crown]) => crown !== shirt));
    }
    if (style === "pigtails" || style === "ponytail") look.hairTie = pick(HAIR_TIES.filter(c => c !== shirt));
    look.glasses = chance(0.22);
    look.earrings = style !== "bob" && chance(gender === "female" ? 0.35 : 0.05);
    const neck = Math.random(), pearls = gender === "female" ? 0.1 : 0, bowTie = gender === "female" ? 0.04 : 0.12;
    if (neck < pearls) look.neck = ["pearls", "cream"];
    else if (neck < pearls + bowTie) look.neck = ["bowtie", pick(BOW_TIES.filter(c => c !== shirt))];
    return look;
  }

  /** The portrait's parts and colours, back to front. */
  function layers(look) {
    const out = [], add = (part, colour) => out.push([part, colour]);
    const skin = "skin" + look.skin;
    if (BACK_PIECES.includes(look.style)) add(`hair-${look.style}-back`, look.hair);
    add("shoulders", look.shirt);
    add("neck", skin);
    if (look.style !== "bob") add("ears", skin);
    add("head", skin);
    add(look.cap ? "hair-tufts-front" : `hair-${look.style}-front`, look.hair);
    if (look.style === "bald") add("brows", look.hair);
    if (look.facialHair) add(look.facialHair, look.hair);
    if (look.hairTie && !look.cap) add(`tie-${look.style}`, look.hairTie);
    add("eyes", "eye");
    add("cheeks", "cheek" + look.skin);
    add(look.facialHair ? `smile-${look.facialHair}` : "smile", "eye");
    if (look.glasses) add("glasses", "navy");
    if (look.earrings) add("earrings", "cheese");
    if (look.neck) add(...look.neck);
    if (look.cap) {
      add("cap-crown", look.cap[0]);
      add("cap-brim", look.cap[1]);
    }
    return out;
  }

  // --- Cars ---------------------------------------------------------------------------------
  const BODIES = ["terracotta", "cheese", "sky", "mug", "pink", "plum", "orange", "lettuce"];
  const ACCENTS = {
    terracotta: ["cream", "cheese", "navy", "white"], cheese: ["navy", "terracotta", "white", "sky"],
    sky: ["cream", "white", "navy", "cheese"], mug: ["cream", "white", "cheese", "navy"],
    pink: ["white", "cream", "plum", "navy"], plum: ["cream", "cheese", "white", "pink"],
    orange: ["cream", "white", "navy"], lettuce: ["cream", "white", "cheese", "navy"],
  };

  function randomCar(shirt) {
    const kind = weighted([["hatch", 3], ["bubble", 2], ["pickup", 2], ["van", 2], ["suv", 2], ["convertible", 2]]);
    const L = A.cars[kind].layout;
    const colour = pick(BODIES.filter(c => c !== shirt));      // so the waving arm stands out
    const car = { kind, colour, accent: pick(ACCENTS[colour]), hubcap: pick(["bolts", "solid", "spokes", "whitewall"]) };
    const deco = Math.random();                                 // at most one, so cars stay calm
    if (deco < 0.2) car.paint = "stripe";
    else if (deco < 0.38 && L.twoTone) car.paint = "twotone";
    else if (deco < 0.62) car.sticker = pick(["star", "heart", "flower", "dots", "bolt"]);
    if (L.roofLoads.length && chance(0.35)) car.roof = pick(L.roofLoads);
    car.spare = L.spare && chance(0.7);
    if (L.cargo && chance(0.75)) car.cargo = pick(["boxes", "plant", "pumpkin"]);
    return car;
  }

  // --- Building one customer's car ---------------------------------------------------------
  let uid = 0;
  const tint = (svg, colour) => `<g color="${C[colour]}">${svg}</g>`;

  function build(car, look) {
    const id = ++uid, art = A.cars[car.kind], P = art.parts, L = art.layout;
    const s = L.headScale, [hx, hy] = L.head, [, ey] = L.elbow;
    let paint = "";
    if (car.paint) {                                            // cut to the body, so windows stay clear
      paint = `<mask id="body${id}" maskUnits="userSpaceOnUse" x="-20" y="-30" width="250" height="140">`
        + `${tint(P.body, "white")}</mask><g mask="url(#body${id})">${tint(P[car.paint], car.accent)}</g>`;
    } else if (car.sticker) {
      const [sx, sy, size] = L.sticker;
      paint = `<g transform="translate(${sx} ${sy}) scale(${size / 10})">${tint(A.stickers[car.sticker], car.accent)}`
        + (car.sticker === "flower" ? A.stickers["flower-center"] : "") + "</g>";
    }
    let roof = "";
    if (car.roof) {
      roof = P.rack;
      if (car.roof === "surfboard") roof += tint(P.surfboard, car.accent);
      else if (car.roof !== "rack") roof += P[car.roof];
    }
    const portrait = layers(look).map(([part, colour]) => tint(A.people[part], colour)).join("");
    const hub = A.hubs[car.hubcap] + (car.hubcap === "solid" ? tint(A.hubs["solid-tint"], car.accent) : "");
    carG.innerHTML =
      `<g class="placed">${P.shadow}`
      + `<g class="rocks">${P.cabin}${car.cargo ? P["cargo-" + car.cargo] : ""}`
      + `<g transform="translate(${hx - 50 * s} ${hy + 7 * s - 50 * s}) scale(${s})">${portrait}</g>`
      + `${P.front}${tint(P.body, car.colour)}${paint}${P.trim}${roof}${car.spare ? P.spare : ""}`
      + `<clipPath id="sill${id}"><rect x="-20" y="-30" width="250" height="${ey + 30}"/></clipPath>`
      + `<g clip-path="url(#sill${id})"><g class="arm">${tint(A.arm.sleeve, look.shirt)}${tint(A.arm.hand, "skin" + look.skin)}</g></g>`
      + "</g>"
      + L.wheels.map(() => `<g class="wheel">${hub}</g>`).join("")
      + "</g>";
    return {
      L,
      placed: carG.querySelector(".placed"),
      rocks: carG.querySelector(".rocks"),
      arm: carG.querySelector(".arm"),
      wheels: [...carG.querySelectorAll(".wheel")],
    };
  }

  // --- Motion (the app's drive-up, then its drive-away) ------------------------------------
  const T = {
    arrive: [0, 2.0], dip: [1.7, 2.3],               // glides in, the nose dips as it stops
    armUp: [2.25, 2.65], wave: 2.65, waveTime: 0.56, // the forearm pops out of the window and waves
    rock: [4.3, 5.05], drive: [4.4, 6.8],            // rocks back as it pulls away, then off to the left
    puffs: [4.4, 4.57, 4.77], puffLife: 0.9,
    end: 7.6,                                        // a moment's quiet, then the next car
    still: 3.0,                                      // the Reduce Motion frame: parked and waving
  };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, [a, b]) => clamp((t - a) / (b - a), 0, 1);
  const easeOut = u => 1 - Math.pow(1 - u, 3);
  const easeIn = u => u * u;
  const backOut = u => 1 + 2.6 * Math.pow(u - 1, 3) + 1.6 * Math.pow(u - 1, 2);

  function pose(t, L) {
    // The car's left end: in from the right, waiting with the driver at the window, then off to the left.
    const from = RIGHT + 8, waiting = (WX0 + WX1) / 2 - L.head[0] * K, gone = -L.length * K - 24;
    const leaving = time => lerp(waiting, gone, easeIn(seg(time, T.drive)));   // starts gently, speeds up
    const arriving = easeOut(seg(t, T.arrive));                                 // glides in and slows to a stop
    const x = t < T.drive[0] ? lerp(from, waiting, arriving) : leaving(t), away = waiting - x;
    const bob = t < T.drive[0]
      ? 0.4 * Math.sin(2 * Math.PI * (from - x) / 30) * (1 - arriving)
      : 0.6 * Math.sin(2 * Math.PI * away / 30) * Math.min(1, away / 12);
    const wt = t - T.wave;
    return {
      x, bob,
      distance: (from - x) / K,
      rock: -1.6 * Math.sin(Math.PI * seg(t, T.dip)) + 1.4 * Math.sin(Math.PI * seg(t, T.rock)),
      armDrop: (1 - backOut(seg(t, T.armUp))) * 26,
      armAngle: wt < 0 ? -4 : -4 + 16 * Math.sin(2 * Math.PI * wt / T.waveTime) * Math.min(1, wt / 0.15),
      puffs: T.puffs.map(emitted => {
        const u = (t - emitted) / T.puffLife;
        if (u <= 0 || u >= 1) return null;
        return {
          x: leaving(emitted) + L.tailpipe[0] * K + 9 * u,
          y: GROUND - (100 - L.tailpipe[1]) * K - 6 * u,
          r: 2.5 + 5.5 * u, o: 0.9 * Math.pow(1 - u, 1.2),
        };
      }),
    };
  }

  puffG.innerHTML = T.puffs.map(() => '<circle fill="#FFFFFF" r="0"/>').join("");
  const puffs = [...puffG.children];

  function render(fig, p) {
    const L = fig.L, [ex, ey] = L.elbow;
    fig.placed.setAttribute("transform", `translate(${p.x} ${GROUND - 100 * K}) scale(${K})`);
    fig.rocks.setAttribute("transform", `translate(0 ${-p.bob}) rotate(${p.rock} ${L.length * 0.78} 90)`);
    fig.arm.setAttribute("transform",
      `translate(${ex} ${ey + p.armDrop}) rotate(${p.armAngle}) scale(${L.headScale * 1.25})`);
    fig.wheels.forEach((g, i) => {
      const [wx, wy, r] = L.wheels[i];
      g.setAttribute("transform", `translate(${wx} ${wy}) rotate(${-p.distance / r * 180 / Math.PI}) scale(${r / A.hubRadius})`);
    });
    p.puffs.forEach((f, i) => {
      const c = puffs[i];
      if (!f) return c.setAttribute("r", 0);
      c.setAttribute("cx", f.x);
      c.setAttribute("cy", f.y);
      c.setAttribute("r", f.r);
      c.setAttribute("opacity", f.o);
    });
  }

  // --- Falling snow, when the scene's weather has it ----------------------------------------
  // A few flakes, slow and swaying gently, wrapping from the bottom back to the top. They fall over the
  // scene, or over the band the page asks for with data-top and data-height on #snow (the home page's
  // iPad shows a little more sky than the scene), as many to the unit as over the scene.
  const snowG = document.getElementById("snow");
  const S = snowG && A.snow;
  const SW = A.scene.size[0];
  const TOP = snowG ? Number(snowG.dataset.top || 0) : 0;
  const SH = snowG ? Number(snowG.dataset.height || A.scene.size[1]) : A.scene.size[1];
  const flakes = S ? Array.from({ length: Math.round(S.flakes * SH / A.scene.size[1]) }, () => ({
    x: Math.random() * SW, y: Math.random() * SH,
    speed: lerp(S.speed[0], S.speed[1], Math.random()),                 // scene units a second
    sway: lerp(2, 5, Math.random()), period: lerp(3, 6, Math.random()), phase: Math.random() * 2 * Math.PI,
    r: lerp(S.radius[0], S.radius[1], Math.random()),
  })) : [];
  if (S) snowG.innerHTML = flakes.map(f => `<circle fill="${S.colour}" r="${f.r.toFixed(2)}"/>`).join("");
  const flakeEls = S ? [...snowG.children] : [];

  function renderSnow(time) {
    flakes.forEach((f, i) => {
      const span = SH + 2 * f.r;                               // from just above the top to just below the bottom
      const y = TOP + (f.y + f.speed * time) % span - f.r;
      const x = f.x + f.sway * Math.sin(2 * Math.PI * time / f.period + f.phase);
      flakeEls[i].setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    });
  }
  renderSnow(0);                                                      // in place before the first frame

  function nextCustomer() {
    const look = randomLook();
    return build(randomCar(look.shirt), look);
  }

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let fig = nextCustomer(), t = 0, snowT = 0, last = null;
  function frame(now) {
    const dt = last == null ? 0 : Math.min(0.1, (now - last) / 1000);   // no jump after a hidden tab
    last = now;
    if (still.matches) {
      render(fig, pose(T.still, fig.L));
      renderSnow(snowT);                                                // the snow hangs still too
      return;                                                           // stays still until it changes
    }
    t += dt;
    snowT += dt;
    if (t >= T.end) {
      t = 0;
      fig = nextCustomer();
    }
    render(fig, pose(t, fig.L));
    renderSnow(snowT);
    requestAnimationFrame(frame);
  }
  still.addEventListener?.("change", () => { last = null; requestAnimationFrame(frame); });
  requestAnimationFrame(frame);
})();
