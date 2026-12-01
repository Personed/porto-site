import type { Content } from './types'

// Same rules as pt.ts: nothing that helps anyone obtain the game, no people, no machine paths,
// nothing under NDA, no names taken from the executable; every number with its evidence level.

export const en: Content = {
  meta: {
    htmlTitle: 'Porto — the native port',
    description:
      'Porto: the Xbox Series build of an open-world game running natively on the PC, without emulating the console. The concept, the proposal, the plan and the progress.',
    updated: 'Updated',
    lastMerge: 'Last merge:',
    tabs: {
      simple: { label: 'Simple', hint: 'for everyone' },
      advanced: { label: 'Advanced', hint: 'for developers' },
    },
    language: 'Language',
    skip: 'Skip to content',
    discord: 'Discord community',
    youtube: 'Watch live on YouTube',
    prd: 'VIctory PRD',
    footer: 'Porto is a community project, GPL-3.0. The repositories are private; to contribute, join through Discord.',
    disclaimer:
      'The project **does not distribute the game** or any of its files, and has no link to its developer or publisher. To run it, everyone needs **their own copy**.',
  },
  evidence: { measured: 'measured', estimate: 'estimate', target: 'target' },
  states: {
    done: 'done',
    'in-progress': 'in progress',
    free: 'free',
    blocked: 'blocked',
    'needs-maintainer': 'awaits decision',
    open: 'open',
  },
  tracks: { bench: 'Bench (M)', study: 'Studies (E)', poc: 'Proofs in VIctory (V)', core: 'Porto core (N)' },
  progress: {
    title: 'Plan progress',
    done: 'done',
    of: 'of',
    tasks: 'tasks',
    inProgressNow: 'In progress now',
    nothingInProgress: 'nothing right now',
    gatesTitle: 'Gates',
    gatesGreen: 'green',
    gateStates: {
      'not started': 'not started',
      'in progress': 'in progress',
      'at risk': 'at risk',
      green: 'green',
      red: 'red',
    },
    note: 'Progress counts tasks, not effort: a study and the whole command core count as 1 each.',
  },

  simple: {
    hero: {
      eyebrow: 'Porto · native port · GPL-3.0',
      title: 'A console game running natively on the PC, without pretending the PC is a console.',
      lead:
        'Today the game runs on the PC through **VIctory**, which imitates the console piece by piece. It works, but it is slow. **Porto** teaches the game\'s own engine to talk to the PC directly. The goal: **a real, locked 30 fps**, on **any graphics card**, using **far less memory**.',
      ctaAdvanced: 'See the technical plan',
      ctaDiscord: 'Join the Discord',
      ctaYoutube: 'Watch live on YouTube',
    },
    analogy: {
      title: 'The idea in one picture',
      intro: 'The game\'s code already runs directly on the PC\'s processor. What is heavy is the graphics.',
      today: {
        title: 'Today: an interpreter for every sentence',
        text:
          'Every time the game asks for something to be drawn, an interpreter translates the request from "console language" to "PC language". There are thousands of requests per frame, and the interpreter handles them **one by one**. The more there is on screen, the slower it gets.',
      },
      porto: {
        title: 'Porto: the game learns to speak PC',
        text:
          'Instead of translating every sentence, we teach the game\'s engine to ask **directly in the PC\'s language**. To do that, we replace a few of the engine\'s own functions with ours, in memory, while the game loads. The game\'s file is never changed.',
      },
      punch: 'Less interpreting, less waiting: the cost stops growing with every object drawn.',
    },
    why: {
      title: 'Why it is needed',
      intro: 'Today\'s numbers, measured in a reference scene (walking in circles on the street) on one machine:',
      stats: [
        { value: '15–16 fps', label: 'in the reference scene, with today\'s emulation', evidence: 'measured' },
        { value: '~40 µs', label: 'of processor time for every object drawn, growing with how many there are', evidence: 'measured' },
        { value: '~26.5 GB', label: 'of RAM in use, because every piece of data exists in two or three copies', evidence: 'measured' },
        { value: '7 attempts', label: 'at making the translation cheaper ended without a gain', evidence: 'measured' },
      ],
      note: 'The conclusion: the translation does not get cheap enough. It has to get out of the way.',
    },
    goals: {
      title: 'What we want to deliver',
      intro: 'The project\'s goals. They can change if the results point another way.',
      items: [
        { title: 'A real, locked 30 fps', text: 'The game was made for 30 frames per second, and its physics depends on it. The goal is a steady 30, frame by frame, not an average.', evidence: 'target' },
        { title: 'Any graphics card', text: 'AMD, NVIDIA and Intel. A single vendor\'s features only come in as optional extras.', evidence: 'target' },
        { title: 'Far less memory', text: 'From ~26.5 GB to around 10–13 GB, to fit machines with 16 GB of RAM.', evidence: 'estimate' },
        { title: 'PC features on top', text: 'FSR, DLSS and XeSS. Frame generation only **above** 30, never as the crutch to reach 30.', evidence: 'target' },
        { title: 'Real ray tracing', text: 'In the end, the console\'s visual fidelity, with ray tracing on cards that have it. A lighter mode without ray tracing stays.', evidence: 'target' },
      ],
    },
    road: {
      title: 'How we get there',
      intro: 'Before building, we **measure and prove** every idea. Each stage only opens when the previous one shows numbers.',
      stages: [
        { title: 'Bench', text: 'Fix the measuring tools so that many people can test the same way.', when: 'now' },
        { title: 'Studies', text: 'Understand from the inside how the game\'s engine works: where it draws, where it keeps memory, how it synchronises.', when: 'now' },
        { title: 'Proofs in VIctory', text: 'Test every idea inside VIctory, off by default, until it proves it works and what it costs.', when: 'starting' },
        { title: 'Porto core', text: 'With the proofs approved, build the real native backend, step by step, measuring at every step.', when: 'after the gates' },
        { title: 'Fidelity and reach', text: 'Native ray tracing, PC features, profiles for machines with little memory.', when: 'last' },
      ],
    },
    expect: {
      title: 'What to expect, honestly',
      intro: 'No empty promises:',
      items: [
        '**You cannot play with Porto yet.** Execution has just started; the game still runs through VIctory.',
        'The maintainer\'s own target is **1 to 2 months**, but the numbers decide: the technical documents estimate "months" for the hardest parts.',
        'If a measurement shows that 30 fps is impossible in a scene, the goal for that scene is revisited **before** spending months building.',
        'A difference below 5% is noise. Nothing is announced as a gain without a measurement.',
      ],
    },
    notIs: {
      title: 'What Porto is not',
      items: [
        'Not a download of the game, nor a modified executable. Nothing from the game is ever distributed.',
        'Not a new emulator: the opposite, it takes the emulation out of the way.',
        'Not frame generation dressed up as performance.',
      ],
    },
    help: {
      title: 'Want to help?',
      intro: 'There is work for many profiles, and every task has a closed scope and one owner at a time.',
      items: [
        { title: 'Test and measure', text: 'Run test scenes on your PC and send the numbers. The more varied the hardware, the better.' },
        { title: 'Reverse engineering', text: 'Understand the engine\'s structures and document what each part does.' },
        { title: 'Programming', text: 'Rust and D3D12: the hook engine, memory, descriptors, presentation.' },
        { title: 'Review and documentation', text: 'Read proposals, point out flaws, make everything clear for newcomers.' },
      ],
      cta: 'The way in is the Discord. To run today\'s build: your own copy of the game (~50 GB) and 32 GB of RAM or more; with 16 GB you can help with reverse engineering and review.',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        { q: 'Why not use frame generation to reach 30?', a: 'Because it only invents in-between frames: the game would still simulate slowly. The goal is 30 real frames; frame generation is an extra on top of that.' },
        { q: 'Why D3D12 and not Vulkan?', a: 'The game was written for a variant of D3D12, and everything that already exists and has been measured is D3D12. Vulkan only after the D3D12 port is done, and only if a measurement shows a gain.' },
        { q: 'Will it work on my card?', a: 'The goal is any card with Shader Model 6.6 and a processor with AVX2. Every special feature (ReBAR, ray tracing) has a fallback path.' },
        { q: 'Can the plan change?', a: 'Yes. The plan is alive: when a result contradicts it, the plan changes, always in writing and with the data.' },
      ],
    },
  },

  advanced: {
    intro: {
      title: 'The technical plan',
      lead:
        'The game\'s engine (Xbox Series build 1.0.2.1) talks directly to a PC backend, through **in-memory hooks** on the engine\'s own functions, without emulating the console\'s unified memory and without per-draw translation. The whole plan is a living spec in the `porto` repository; this tab summarises v3.',
    },
    state: {
      title: 'Where we are (measured)',
      intro: 'Reference scene: walking in circles on the street, from a fixed save, Series S + FSR profile, no pacer and no frame generation. **One scene, one machine** (Ryzen 7 5700X, RX 9060 XT 16 GB, 64 GB DDR4-2933).',
      rows: [
        { metric: 'fps (`victory-native` main)', value: '~15–16 (61–66 ms per frame)', evidence: 'measured' },
        { metric: 'city centre (10–12 thousand draws)', value: '~8–12 fps', evidence: 'estimate' },
        { metric: 'CPU cost per draw', value: '~40–45 µs, linear with draws', evidence: 'measured' },
        { metric: 'translation (4 workers)', value: '~240–260 thread-ms per frame, 84–87% of the frame', evidence: 'measured' },
        { metric: 'submission thread', value: '~43 ms per frame, not broken down yet', evidence: 'measured' },
        { metric: 'GPU busy', value: '~43%', evidence: 'measured' },
        { metric: 'private RAM / working set', value: '~26.5–27 GB / ~21 GB; 33.6 GB at 25 min in a heavy scene', evidence: 'measured' },
        { metric: 'VRAM', value: '~10 GB on the card + ~13 GB of system memory read by the GPU', evidence: 'measured' },
        { metric: 'load crash', value: '3 of 6 control loads (2026-11-30)', evidence: 'measured' },
        { metric: 'emulated ray tracing on', value: '4.4–4.8 fps, 108–114 ms of GPU', evidence: 'measured' },
      ],
      note: 'Of the per-draw cost we can already measure (`mirror`, `keep_ref`, `readable`: 89.6 thread-ms), only 35% of the workers\' time is explained; the rest is translation bookkeeping with no breakdown.',
    },
    approach: {
      title: 'The approach: in-memory hooks',
      intro: 'A single process: our executable loads the game\'s executable into its own memory, and the game\'s code runs natively on the CPU.',
      points: [
        { title: 'Hook where state is consumed', text: 'The hooks go on the flush, the draw and the dispatch, where the engine consumes state, not on the ~500 functions that produce it. Everything outside the flush gets its own hook or stays pass-through.' },
        { title: 'A real hook engine', text: 'A declarative table, a prologue relocator that handles `rip`-relative instructions, a trampoline area reserved early within ±2 GB of the image, per-thread telemetry off by default.' },
        { title: 'Nothing from the game stored', text: 'Each hook checks the **hash** of the original window, never its bytes. A different build: hooks off, and the game runs on the emulated fallback.' },
        { title: 'Modified executable only by criterion', text: 'Only if a **measured** defect or cost requires changing inline code at many sites, generated on each user\'s machine, after a legal analysis. Recompilation only if indispensable.' },
      ],
    },
    architecture: {
      title: 'Core architecture',
      intro: 'Four layers, with VIctory\'s emulation as the fallback for what is not native yet.',
      layers: [
        { name: '0 · Base', what: 'loader, system services, shader translator and cache, formats, build identity', origin: 'reused from VIctory' },
        { name: '1 · Hooks', what: 'declarative table, relocator, trampolines, per-thread telemetry', origin: 'born in proof V1' },
        { name: '2 · Engine model', what: 'the engine\'s structures in Rust, only the fields used, per-build offsets', origin: 'born from the oracle (V4)' },
        { name: '3 · Native backend', what: 'memory by intent, PC resources and descriptors, command recorder, barriers, queues, presentation at 30 fps', origin: 'new' },
      ],
      notes: [
        'Core order: **memory → resources → descriptors → commands**, with fps measured at the end of each step.',
        'Hybrid mode: ownership changes per **whole list or per context**, never in the middle of a list; on a handover every dirty bit is forced.',
        'The "game address → host resource" map stays; what goes away is the **per-draw** check.',
        'The internal interface is written in the console\'s concepts, not in D3D12 objects, so that Vulkan stays possible later.',
      ],
    },
    memory: {
      title: 'Memory: a single copy',
      intro: 'Today every byte exists two or three times. Each pool goes where its readers are, per machine class. Target (estimate): private RAM from ~26.5 to ~10–13 GB.',
      head: ['Pool', 'Who reads it (one scene)', '16 GB RAM + 8 GB VRAM', '≥ 32 GB + ≥ 12 GB'],
      rows: [
        ['32-bit heap and ring (185 MB)', 'CPU and GPU', 'RAM, in place', 'same'],
        ['onion (~2.5 GB)', 'CPU heavily, GPU', 'RAM', 'same'],
        ['garlic (1.28 GB)', 'CPU writes, GPU reads', 'opened in place', '`GPU_UPLOAD` over ReBAR'],
        ['ST (1.79 GB reserved, ~313 MB live)', 'GPU only', 'VRAM, no RAM pages', 'same'],
        ['page pool + alias (up to ~4 GB)', 'GPU only', 'VRAM with a tile budget', 'full VRAM'],
      ],
      rules: [
        'No pool loses its RAM pages without a safety net, 0 CPU touches in 5 scenes and a way back.',
        'The ring and the 32-bit heap never go to the card: the game\'s CPU reads there.',
        'Every memory change goes through a 20–30 minute soak.',
      ],
    },
    rt: {
      title: 'Hardware ray tracing',
      intro: 'The game does not use a ray tracing API: traversal is the game\'s own compute, and only the node test is a hardware instruction on the console.',
      points: [
        'The game\'s BVH builder is **all-or-nothing**: run partially, it wrote invalid bounds and crashed the game.',
        'The plan is to hook where the game hands geometry and instances to the builder, and build the structures with DXR: cached static BLAS, dynamic ones with refit, a per-frame TLAS, trace shaders in `RayQuery`.',
        'The correctness reference is physical coherence (shadow where there is an occluder, no light leaks), because the emulated builder gets a lot wrong.',
      ],
      gates: [
        { id: 'R1', text: 'static structures without a partial builder: the packed format decoded, or the rehydration stages isolated without corrupting memory' },
        { id: 'R2', text: '100% of BLAS and instances accepted by the driver, before any fps number' },
        { id: 'R3', text: 'emulated ray tracing measured on both test machines, and the fps target with RT written per machine' },
      ],
    },
    work: {
      title: 'How the work moves',
      intro: 'Four tracks and five stages. The core only starts with gates G1–G5 and G8 green.',
      tracks: [
        { prefix: 'E', name: 'Study', what: 'a closed question → a document or a counters-only probe', where: 'reverse engineering, and probes in `victory-native`' },
        { prefix: 'V', name: 'Proof of concept', what: 'a core idea tested in VIctory: does it start? does it break? what does it cost? what does it prove?', where: '`victory-native`, behind a switch that is off' },
        { prefix: 'N', name: 'Core', what: 'the real native backend', where: 'the `porto` repository, only after the gates' },
        { prefix: 'M', name: 'Bench', what: 'what lets many people work together: local gates, harness, crash rate', where: 'both repositories' },
      ],
      stages: [
        { name: '0 · Bench', what: 'local gates, the `fmt` decision, flaky tests, a portable harness, crash rate', ends: 'G8 measured and M1–M6 closed' },
        { name: '1 · Studies', what: 'reverse engineering and probes (E1–E17)', ends: 'each study by its own stop criterion' },
        { name: '2 · Proofs in VIctory', what: 'hook engine → pass-through hooks → game floor and oracle → one native pass', ends: 'G1–G5 + G8 green' },
        { name: '3 · Core', what: 'Porto is born from a `victory-native` SHA; native backend step by step', ends: 'a real 30 fps in the reference scene through the native backend' },
        { name: '4 · Fidelity and reach', what: 'native ray tracing, PC features, 16/8 and 6 GB profiles, the user tool', ends: 'according to gates R1–R3' },
      ],
    },
    gates: {
      title: 'Gates',
      intro: 'Criteria measured in VIctory, with logs. Image thresholds are written **before** the run.',
      head: ['Gate', 'What', 'Criterion', 'If it fails'],
      items: [
        { id: 'G1', name: 'Hook coverage', criterion: '0 calls from unmapped functions in 5 scenes × 300 s', ifFails: 'map the new callers; that path stays pass-through' },
        { id: 'G2', name: 'Context model', criterion: 'differential oracle: 0 divergences draw by draw, 3×300 s per scene', ifFails: 'the diverging group stays pass-through' },
        { id: 'G3', name: 'Stable hooks', criterion: '12 loads + 3×300 s, crash rate not above the control, fps within ±5%', ifFails: 'review the relocator and the trampolines' },
        { id: 'G4', name: 'Game floor', criterion: 'list calls swallowed: ≤ 25 ms on the street and ≤ 33 ms in the dense scene', ifFails: 'the 30 fps target is revisited before any core code' },
        { id: 'G5', name: 'One pass end to end', criterion: 'one compute and one graphics pass recorded by us; pixel difference below the threshold; extrapolated cost < 33 ms', ifFails: 'stop at memory + descriptors and re-evaluate the command core' },
        { id: 'G6', name: 'Memory', criterion: '0 CPU touches on retired pages; 20 min soak without device removed', ifFails: 'the pool goes back to the old path with a warning' },
        { id: 'G7', name: 'Descriptors', criterion: 'mirror design per record, versioned per frame, checked against the oracle', ifFails: 'the core designs descriptors from scratch' },
        { id: 'G8', name: 'Bench stability', criterion: 'load crash ≤ 1 in 20 loads on the control', ifFails: 'no proof is promoted; the crash becomes the main front' },
        { id: 'G9', name: 'Second vendor', criterion: 'G3 and G5 repeated on machine B (NVIDIA)', ifFails: 'the vendor problem becomes a task before N4' },
      ],
      rule: 'The core starts with **G1–G5 and G8** green. G6, G7 and G9 may close in parallel with the start of the core.',
    },
    path: {
      title: 'Critical path',
      intro: 'What serialises, and why: the hooks need the engine; the oracle needs the hooks and the meaning of the fields; a pass recorded by us needs the oracle; the core needs the gates.',
      chain: ['E17 + M9 → E1 (batch 1)', 'E1 → E2 (by group)', 'V1 → V2 (pass-through)', 'V2 + E2 → V4 (oracle)', 'V4 → V5 (compute) → V6 (graphics)', 'V2 → V3 (floor) → G4', 'M5 → G8', 'gates → N0 → N2 → N3 → N4 → N5 → N6 → N7 → N8'],
      serial: [
        { title: 'Large files', text: '`host.rs`, `xmem.rs`, `shadow.rs`, `watch.rs`, `queue.rs`: one writer at a time, reserved in the task\'s claim.' },
        { title: 'Shader translator', text: 'Binding changes in announced windows, with a cache warm on every machine.' },
        { title: 'The measurement machine', text: 'The harness\'s FIFO queue; no build and no Ghidra during a run.' },
      ],
    },
    tasks: {
      title: 'Every task',
      intro: 'Each task has a file with a closed scope and acceptance criteria, and an issue with its live state. One task, one owner: claims go through a script that refuses a task that is taken or blocked.',
      all: 'All',
      empty: 'No task in this filter.',
    },
    decisions: {
      title: 'Decisions (ADRs)',
      intro: 'Every decision has an ADR with the reasoning, the options and the evidence.',
      items: [
        { id: '0001', title: 'D3D12; Vulkan only after the D3D12 port, and only with a measured gain' },
        { id: '0002', title: 'Native on the PC: no unified-memory emulation, no per-draw translation' },
        { id: '0003', title: 'Any GPU; vendor-only features as optional; floor AVX2 + SM 6.6' },
        { id: '0004', title: 'A real locked 30 fps; frame generation only above 30' },
        { id: '0005', title: 'In-memory hooks in the same process' },
        { id: '0006', title: 'Nothing from the game is ever distributed' },
        { id: '0009', title: 'Final goal: console fidelity with hardware ray tracing' },
        { id: '0010', title: 'End of per-draw translation optimisation (7 attempts without gain)' },
        { id: '0011', title: 'Measure the game floor before building the command core' },
        { id: '0012', title: 'Prove in VIctory before building in Porto' },
        { id: '0013', title: 'Every behaviour change behind a switch that is off' },
        { id: '0016', title: 'Core order: memory, resources, descriptors, commands' },
        { id: '0017', title: 'Hybrid mode per whole list or context' },
        { id: '0028', title: 'No hosted CI while private: the gates run locally' },
        { id: '0029', title: 'A task claim is a lock: one task, one owner' },
        { id: '0021', title: '`fmt` policy', proposed: true },
        { id: '0025', title: 'Per-front integration branches', proposed: true },
      ],
      living: 'Any decision can change when the results call for it: the change is a new ADR that supersedes the old one, with the data.',
    },
    contribute: {
      title: 'How to contribute',
      intro: 'The repositories are private: to contribute, join through the Discord. Inside, the flow is:',
      steps: [
        { title: 'Pick a free task', text: '`pwsh tools/task.ps1 list`, or the "Free" column of the task board.' },
        { title: 'Claim it before anything else', text: '`pwsh tools/task.ps1 claim <ID> -Branch <branch> -Files <files>`. It refuses a task that is taken, blocked, or needs a large file someone else holds.' },
        { title: 'Work in your own worktree', text: 'A proof of concept lives in `victory-native`, behind a switch that is off, in a new file wired in by one line in the large file.' },
        { title: 'Deliver through a PR', text: 'Class A (document), B (code behind a switch) or C (switch on by default, with a full A/B). Local gates green, summary pasted. Nobody merges their own PR.' },
      ],
      rules: [
        'Nothing from the game in the repository: no assets, no executable, no decompiled code, no extracted strings.',
        'Always against a `main` control on the same machine; interleaved A/B, ≥ 3 runs of 300 s per arm; < 5% is noise.',
        'Never run the game as Administrator.',
        'Everything in the repository in English.',
      ],
    },
    risks: {
      title: 'Main risks',
      items: [
        { title: 'Performance', text: 'The game floor may exceed 33 ms in dense scenes (G4). The game\'s own CPU would then become the front.' },
        { title: 'Hooks', text: 'Tied to build 1.0.2.1; prologue relocation with rare cases; trampolines competing for the image\'s neighbourhood.' },
        { title: 'Barriers and queues', text: 'The translation of the console\'s states is inferred (B); a mistake gives intermittent corruption or device removed.' },
        { title: 'Load crash', text: 'The game\'s watchdog kills the process after ~30 s without a frame; two live hypotheses.' },
        { title: 'People', text: 'The maintainer as a single point (merge, machine A, NDA material).' },
      ],
    },
    doNot: {
      title: 'Do not do (learned from measurement)',
      intro: 'Each item was measured or broke something. Reopening one needs new data.',
      items: [
        'Optimise per-draw translation.',
        '`VICTORY_FRAME_INTERVAL_MS=0`, `SUBMIT_FRAMES=0`, `QUEUE_HOST_TEXTURES=0`, `panic = "abort"`.',
        'Put the ring or the 32-bit heap on the card; open in place what receives tiles.',
        'Run the game\'s BVH builder partially.',
        'Compare runs with a VRAM budget different from the control\'s; read fps with another game, a build or Ghidra running.',
        'Test frame generation before a real 30 fps.',
      ],
    },
  },
}
