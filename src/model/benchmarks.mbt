///|
/// Classic Cassandra, Kaelbling & Littman (1994) Tiger POMDP benchmark.
///
/// - States: `tiger-left` (0), `tiger-right` (1)
/// - Actions: `listen` (0), `open-left` (1), `open-right` (2)
/// - Observations: `tiger-left` (0), `tiger-right` (1)
/// - Discount: `0.95`
/// - Listening costs `-1`, keeps state unchanged, and hears the true side with probability `0.85`.
/// - Opening the tiger door yields `-100`; opening the treasure door yields `+10`; both reset state uniformly.
pub fn tiger(discount~ : Double = 0.95, accuracy~ : Double = 0.85) -> Pomdp {
  let err = 1.0 - accuracy
  let states = ["tiger-left", "tiger-right"]
  let actions = ["listen", "open-left", "open-right"]
  let observations = ["tiger-left", "tiger-right"]
  let start = [0.5, 0.5]
  // T[a][s][s']
  let transitions = [
    // listen: identity
    1.0, 0.0, 0.0, 1.0,
    // open-left: uniform reset
     0.5, 0.5, 0.5, 0.5,
    // open-right: uniform reset
     0.5, 0.5, 0.5, 0.5,
  ]
  // O[a][s'][o]
  let observations_prob = [
    // listen
    accuracy, err, err, accuracy,
    // open-left: uniform observation
     0.5, 0.5, 0.5, 0.5,
    // open-right: uniform observation
     0.5, 0.5, 0.5, 0.5,
  ]
  // R[a][s]
  let rewards = [
    // listen
    -1.0, -1.0,
    // open-left
     -100.0, 10.0,
    // open-right
     10.0, -100.0,
  ]
  {
    name: "tiger",
    states,
    actions,
    observations,
    discount,
    start,
    transitions,
    observations_prob,
    rewards,
  }
}

///|
/// Industrial Predictive Machine Maintenance POMDP (3 states, 3 actions, 2 observations).
///
/// - States: `healthy` (0), `degraded` (1), `failing` (2)
/// - Actions: `operate` (0), `inspect` (1), `overhaul` (2)
/// - Observations: `normal` (0), `vibration` (1)
/// - Discount: `0.95`
pub fn machine_maintenance(discount~ : Double = 0.95) -> Pomdp {
  let states = ["healthy", "degraded", "failing"]
  let actions = ["operate", "inspect", "overhaul"]
  let observations = ["normal", "vibration"]
  let start = [0.7, 0.25, 0.05]
  // T[a][s][s']
  let transitions = [
    // operate: machine wears down stochastically
    0.80, 0.18, 0.02, 0.00, 0.70, 0.30, 0.00, 0.00, 1.00,
    // inspect: minimal wear, high diagnostic accuracy
     0.95, 0.05, 0.00, 0.00, 0.90, 0.10, 0.00, 0.00, 1.00,
    // overhaul: restores machine to healthy
     1.00, 0.00, 0.00, 1.00, 0.00, 0.00, 1.00, 0.00, 0.00,
  ]
  // O[a][s'][o]
  let observations_prob = [
    // operate: noisy passive sensor
    0.85, 0.15, 0.55, 0.45, 0.20, 0.80,
    // inspect: accurate active diagnostic test
     0.96, 0.04, 0.25, 0.75, 0.04, 0.96,
    // overhaul: machine is reset
     0.95, 0.05, 0.95, 0.05, 0.95, 0.05,
  ]
  // R[a][s]
  let rewards = [
    // operate: high profit when healthy, moderate degraded, costly failure
    12.0, 5.0, -35.0,
    // inspect: inspection cost
     -2.0, -2.0, -4.0,
    // overhaul: scheduled maintenance cost
     -12.0, -12.0, -12.0,
  ]
  {
    name: "machine-maintenance",
    states,
    actions,
    observations,
    discount,
    start,
    transitions,
    observations_prob,
    rewards,
  }
}

///|
/// 4-Cell 1D Active Localization Corridor POMDP.
///
/// An agent starts with uniform uncertainty across cells `c0, c1, c2, c3`.
/// Target cell is `c2`. Moving `left`/`right` succeeds with prob 0.85 (else stays put).
/// Sensing distinguishes left wall (`c0`), interior (`c1`/`c2`), and right wall (`c3`),
/// so the optimal agent deliberately moves toward a wall to collapse uncertainty,
/// then navigates cleanly to `c2` and executes `claim`.
pub fn corridor_localization(discount~ : Double = 0.95) -> Pomdp {
  let states = ["c0", "c1", "c2", "c3"]
  let actions = ["move-left", "move-right", "claim"]
  let observations = ["wall-left", "interior", "wall-right"]
  let start = [0.25, 0.25, 0.25, 0.25]
  // T[a][s][s']
  let transitions = [
    // move-left (0.85 left, 0.15 stay; c0 stays at c0)
    1.00, 0.00, 0.00, 0.00, 0.85, 0.15, 0.00, 0.00, 0.00, 0.85, 0.15, 0.00, 0.00,
    0.00, 0.85, 0.15,
    // move-right (0.85 right, 0.15 stay; c3 stays at c3)
     0.15, 0.85, 0.00, 0.00, 0.00, 0.15, 0.85, 0.00, 0.00, 0.00, 0.15, 0.85, 0.00,
    0.00, 0.00, 1.00,
    // claim: resets episode uniformly
     0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25,
    0.25, 0.25, 0.25,
  ]
  // O[a][s'][o]
  let obs_row = [
    0.90, 0.08, 0.02, // c0 -> mostly wall-left
     0.05, 0.90, 0.05, // c1 -> mostly interior
     0.05, 0.90, 0.05, // c2 -> mostly interior
     0.02, 0.08, 0.90, // c3 -> mostly wall-right
  ]
  let obs_reset = [
    0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33,
  ]
  let observations_prob : Array[Double] = []
  // move-left
  for i = 0; i < obs_row.length(); i = i + 1 {
    observations_prob.push(obs_row[i])
  }
  // move-right
  for i = 0; i < obs_row.length(); i = i + 1 {
    observations_prob.push(obs_row[i])
  }
  // claim
  for i = 0; i < obs_reset.length(); i = i + 1 {
    observations_prob.push(obs_reset[i])
  }
  // R[a][s]
  let rewards = [
    // move-left
    -1.0, -1.0, -1.0, -1.0,
    // move-right
     -1.0, -1.0, -1.0, -1.0,
    // claim: +25 at target c2, -20 otherwise
     -20.0, -20.0, 25.0, -20.0,
  ]
  {
    name: "corridor-localization",
    states,
    actions,
    observations,
    discount,
    start,
    transitions,
    observations_prob,
    rewards,
  }
}

///|
/// Active Sensor Target-Tracking POMDP (4 quadrants, 4 actions, 3 observations).
///
/// A moving target drifts across 4 zones (`north-west`, `north-east`, `south-west`, `south-east`).
/// The agent can actively ping northern or southern zones to localize, or commit a capture north/south.
pub fn sensor_tracking(discount~ : Double = 0.92) -> Pomdp {
  let states = ["nw", "ne", "sw", "se"]
  let actions = ["scan-north", "scan-south", "capture-north", "capture-south"]
  let observations = ["none", "weak", "strong"]
  let start = [0.25, 0.25, 0.25, 0.25]
  // Mild lateral drift during scans; reset on capture
  let scan_t = [
    0.80, 0.15, 0.05, 0.00, 0.15, 0.80, 0.00, 0.05, 0.05, 0.00, 0.80, 0.15, 0.00,
    0.05, 0.15, 0.80,
  ]
  let reset_t = Array::make(16, 0.25)
  let transitions : Array[Double] = []
  for _k = 0; _k < 2; _k = _k + 1 {
    for i = 0; i < scan_t.length(); i = i + 1 {
      transitions.push(scan_t[i])
    }
  }
  for _k = 0; _k < 2; _k = _k + 1 {
    for i = 0; i < reset_t.length(); i = i + 1 {
      transitions.push(reset_t[i])
    }
  }
  // O[a][s'][o]
  let observations_prob = [
    // scan-north: strong on nw/ne, weak/none on sw/se
    0.05, 0.15, 0.80, 0.05, 0.15, 0.80, 0.70, 0.25, 0.05, 0.70, 0.25, 0.05,
    // scan-south: strong on sw/se
     0.70, 0.25, 0.05, 0.70, 0.25, 0.05, 0.05, 0.15, 0.80, 0.05, 0.15, 0.80,
    // capture-north (uniform post-reset obs)
     0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33,
    // capture-south (uniform post-reset obs)
     0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33,
  ]
  let rewards = [
    // scan-north
    -1.5, -1.5, -1.5, -1.5,
    // scan-south
     -1.5, -1.5, -1.5, -1.5,
    // capture-north: +20 if target in north, -25 if in south
     20.0, 20.0, -25.0, -25.0,
    // capture-south: +20 if target in south, -25 if in north
     -25.0, -25.0, 20.0, 20.0,
  ]
  {
    name: "sensor-tracking",
    states,
    actions,
    observations,
    discount,
    start,
    transitions,
    observations_prob,
    rewards,
  }
}

///|
/// Russell & Norvig (AIMA) classic 4x3 Stochastic GridWorld MDP.
///
/// Layout (row 0 bottom -> row 2 top, col 0 left -> col 3 right):
/// - Wall at `(1, 1)` (excluded).
/// - Terminal absorbing states: `(3, 2)` (+1.0 reward upon entry/action) and `(3, 1)` (-1.0),
///   transitioning into an absorbing `done` state with 0 reward.
/// - Non-terminal cells incur `step_cost` (default `-0.04`), move in intended direction
///   with probability `0.8`, and slip perpendicular left/right with probability `0.1` each.
pub fn gridworld_4x3_mdp(
  discount~ : Double = 0.99,
  step_cost~ : Double = -0.04,
) -> Mdp {
  // 11 grid cells + 1 absorbing `done` state = 12 states
  let coords : Array[(Int32, Int32)] = [
    (0, 0),
    (1, 0),
    (2, 0),
    (3, 0),
    (0, 1),
    (2, 1),
    (3, 1),
    (0, 2),
    (1, 2),
    (2, 2),
    (3, 2),
  ]
  let states : Array[String] = []
  for i = 0; i < coords.length(); i = i + 1 {
    let (x, y) = coords[i]
    states.push("c\{x}_\{y}")
  }
  states.push("done")
  let done_idx = 11
  let goal_idx = 10 // (3, 2)
  let pit_idx = 6 // (3, 1)
  let actions = ["north", "east", "south", "west"]
  let n = states.length()
  let m = actions.length()
  let transitions = Array::make(m * n * n, 0.0)
  let rewards = Array::make(m * n, 0.0)

  fn find_cell(x : Int32, y : Int32) -> Int32 {
    for i = 0; i < coords.length(); i = i + 1 {
      let (cx, cy) = coords[i]
      if cx == x && cy == y {
        return i
      }
    }
    -1
  }

  fn move_from(s : Int32, dir : Int32) -> Int32 {
    let (x, y) = coords[s]
    let (nx, ny) = match dir {
      0 => (x, y + 1) // north
      1 => (x + 1, y) // east
      2 => (x, y - 1) // south
      _ => (x - 1, y) // west
    }
    let idx = find_cell(nx, ny)
    if idx >= 0 {
      idx
    } else {
      s
    }
  }

  for a = 0; a < m; a = a + 1 {
    for s = 0; s < n; s = s + 1 {
      let base = a * n * n + s * n
      if s == done_idx {
        transitions[base + done_idx] = 1.0
        rewards[a * n + s] = 0.0
      } else if s == goal_idx {
        transitions[base + done_idx] = 1.0
        rewards[a * n + s] = 1.0
      } else if s == pit_idx {
        transitions[base + done_idx] = 1.0
        rewards[a * n + s] = -1.0
      } else {
        rewards[a * n + s] = step_cost
        let left_dir = (a + 3) % 4
        let right_dir = (a + 1) % 4
        let s_fwd = move_from(s, a)
        let s_left = move_from(s, left_dir)
        let s_right = move_from(s, right_dir)
        transitions[base + s_fwd] = transitions[base + s_fwd] + 0.8
        transitions[base + s_left] = transitions[base + s_left] + 0.1
        transitions[base + s_right] = transitions[base + s_right] + 0.1
      }
    }
  }
  { name: "gridworld-4x3", states, actions, discount, transitions, rewards, }
}

///|
/// Classic Chrisman (1992) Space Shuttle Docking POMDP (8 states, 3 actions, 5 observations).
///
/// A cargo shuttle moves between two space stations (LRV and MRV) with noisy attitude
/// sensors and partial docking visibility. Sparse transition structure makes it a standard
/// benchmark for point-based solvers (PBVI, Perseus, SARSOP) and CSR sparse kernels.
pub fn shuttle(discount~ : Double = 0.95) -> Pomdp {
  let states = [
    "docked-lrv", "docked-mrv", "space-lrv", "space-mrv", "at-lrv-in", "at-lrv-out",
    "at-mrv-in", "at-mrv-out",
  ]
  let actions = ["turn-around", "go-forward", "backup"]
  let observations = [
    "see-lrv", "see-mrv", "see-nothing", "docked-lrv", "docked-mrv",
  ]
  let start = [0.0, 0.0, 0.5, 0.5, 0.0, 0.0, 0.0, 0.0]
  let n = 8
  let m = 3
  let k = 5
  let transitions = Array::make(m * n * n, 0.0)
  let observations_prob = Array::make(m * n * k, 0.0)
  let rewards = Array::make(m * n, -0.1)

  fn set_t(a : Int32, s : Int32, sp : Int32, p : Double) -> Unit {
    transitions[a * n * n + s * n + sp] = transitions[a * n * n + s * n + sp] +
      p
  }

  fn set_o(a : Int32, sp : Int32, o : Int32, p : Double) -> Unit {
    observations_prob[a * n * k + sp * k + o] = p
  }

  // Action 0: turn-around (flips orientation in place; undocks gently when docked)
  set_t(0, 0, 5, 1.0) // docked-lrv -> at-lrv-out
  set_t(0, 1, 7, 1.0) // docked-mrv -> at-mrv-out
  set_t(0, 2, 3, 1.0) // space-lrv -> space-mrv
  set_t(0, 3, 2, 1.0) // space-mrv -> space-lrv
  set_t(0, 4, 5, 1.0) // at-lrv-in -> at-lrv-out
  set_t(0, 5, 4, 1.0) // at-lrv-out -> at-lrv-in
  set_t(0, 6, 7, 1.0) // at-mrv-in -> at-mrv-out
  set_t(0, 7, 6, 1.0) // at-mrv-out -> at-mrv-in

  // Action 1: go-forward (moves toward faced direction; colliding with station bounces)
  set_t(1, 0, 0, 1.0)
  set_t(1, 1, 1, 1.0)
  set_t(1, 2, 4, 0.85)
  set_t(1, 2, 2, 0.15)
  set_t(1, 3, 6, 0.85)
  set_t(1, 3, 3, 0.15)
  set_t(1, 4, 4, 1.0) // bumped LRV nose-first
  set_t(1, 5, 3, 0.90) // leaves LRV toward MRV
  set_t(1, 5, 5, 0.10)
  set_t(1, 6, 6, 1.0) // bumped MRV nose-first
  set_t(1, 7, 2, 0.90) // leaves MRV toward LRV
  set_t(1, 7, 7, 0.10)

  // Action 2: backup (docks cleanly when facing away from a station; drifts otherwise)
  set_t(2, 0, 0, 1.0)
  set_t(2, 1, 1, 1.0)
  set_t(2, 2, 3, 0.40)
  set_t(2, 2, 2, 0.60)
  set_t(2, 3, 2, 0.40)
  set_t(2, 3, 3, 0.60)
  set_t(2, 4, 2, 0.70)
  set_t(2, 4, 4, 0.30)
  set_t(2, 5, 0, 0.85) // backs into LRV dock
  set_t(2, 5, 5, 0.15)
  set_t(2, 6, 3, 0.70)
  set_t(2, 6, 6, 0.30)
  set_t(2, 7, 1, 0.85) // backs into MRV dock
  set_t(2, 7, 7, 0.15)

  // Observations: docked states report dock sensor; approaching states see station ahead
  for a = 0; a < m; a = a + 1 {
    set_o(a, 0, 3, 0.95)
    set_o(a, 0, 2, 0.05)
    set_o(a, 1, 4, 0.95)
    set_o(a, 1, 2, 0.05)
    set_o(a, 2, 0, 0.75)
    set_o(a, 2, 2, 0.25)
    set_o(a, 3, 1, 0.75)
    set_o(a, 3, 2, 0.25)
    set_o(a, 4, 0, 0.90)
    set_o(a, 4, 2, 0.10)
    set_o(a, 5, 2, 0.90)
    set_o(a, 5, 1, 0.10)
    set_o(a, 6, 1, 0.90)
    set_o(a, 6, 2, 0.10)
    set_o(a, 7, 2, 0.90)
    set_o(a, 7, 0, 0.10)
  }

  // Rewards: backing into MRV delivers cargo (+10), backing into LRV loads (+4),
  // driving nose-first into a station incurs collision penalty (-3).
  rewards[1 * n + 4] = -3.0
  rewards[1 * n + 6] = -3.0
  rewards[2 * n + 5] = 4.0
  rewards[2 * n + 7] = 10.0

  {
    name: "shuttle",
    states,
    actions,
    observations,
    discount,
    start,
    transitions,
    observations_prob,
    rewards,
  }
}

///|
/// Classic 4x3 Partially Observable Maze POMDP (11 states, 4 actions, 6 observations).
///
/// Mirrors the Russell & Norvig 4x3 grid layout (wall at `(1, 1)`), with stochastic
/// movement (0.8 intended, 0.1 left, 0.1 right), noisy local wall-configuration sensors,
/// `+1.0` goal at `(3, 2)`, `-1.0` pit at `(3, 1)`, and uniform episode reset from terminals.
pub fn maze_4x3(
  discount~ : Double = 0.95,
  step_cost~ : Double = -0.04,
) -> Pomdp {
  let coords : Array[(Int32, Int32)] = [
    (0, 0),
    (1, 0),
    (2, 0),
    (3, 0),
    (0, 1),
    (2, 1),
    (3, 1),
    (0, 2),
    (1, 2),
    (2, 2),
    (3, 2),
  ]
  let states : Array[String] = []
  for i = 0; i < coords.length(); i = i + 1 {
    let (x, y) = coords[i]
    states.push("c\{x}_\{y}")
  }
  let actions = ["north", "east", "south", "west"]
  let observations = [
    "wall-sw", "wall-ns", "wall-ew", "wall-nw", "wall-n", "beacon",
  ]
  let n = 11
  let m = 4
  let k = 6
  let goal_idx = 10 // (3, 2)
  let pit_idx = 6 // (3, 1)

  // Uniform initial belief across the 9 non-terminal cells.
  let start = Array::make(n, 0.0)
  for s = 0; s < n; s = s + 1 {
    if s != goal_idx && s != pit_idx {
      start[s] = 1.0 / 9.0
    }
  }

  let transitions = Array::make(m * n * n, 0.0)
  let observations_prob = Array::make(m * n * k, 0.0)
  let rewards = Array::make(m * n, step_cost)

  fn find_cell(x : Int32, y : Int32) -> Int32 {
    for i = 0; i < coords.length(); i = i + 1 {
      let (cx, cy) = coords[i]
      if cx == x && cy == y {
        return i
      }
    }
    -1
  }

  fn move_from(s : Int32, dir : Int32) -> Int32 {
    let (x, y) = coords[s]
    let (nx, ny) = match dir {
      0 => (x, y + 1)
      1 => (x + 1, y)
      2 => (x, y - 1)
      _ => (x - 1, y)
    }
    let idx = find_cell(nx, ny)
    if idx >= 0 {
      idx
    } else {
      s
    }
  }

  for a = 0; a < m; a = a + 1 {
    for s = 0; s < n; s = s + 1 {
      let base = a * n * n + s * n
      if s == goal_idx || s == pit_idx {
        rewards[a * n + s] = if s == goal_idx { 1.0 } else { -1.0 }
        for sp = 0; sp < n; sp = sp + 1 {
          if sp != goal_idx && sp != pit_idx {
            transitions[base + sp] = 1.0 / 9.0
          }
        }
      } else {
        rewards[a * n + s] = step_cost
        let left_dir = (a + 3) % 4
        let right_dir = (a + 1) % 4
        let s_fwd = move_from(s, a)
        let s_left = move_from(s, left_dir)
        let s_right = move_from(s, right_dir)
        transitions[base + s_fwd] = transitions[base + s_fwd] + 0.8
        transitions[base + s_left] = transitions[base + s_left] + 0.1
        transitions[base + s_right] = transitions[base + s_right] + 0.1
      }
    }
  }

  // Primary local-wall observation per cell with 0.85 sensor accuracy (0.03 noise across others).
  let primary_obs = [0, 1, 1, 0, 2, 2, 5, 3, 4, 4, 5]
  for a = 0; a < m; a = a + 1 {
    for sp = 0; sp < n; sp = sp + 1 {
      let po = primary_obs[sp]
      for o = 0; o < k; o = o + 1 {
        observations_prob[a * n * k + sp * k + o] = if o == po {
          0.85
        } else {
          0.03
        }
      }
    }
  }

  {
    name: "maze-4x3",
    states,
    actions,
    observations,
    discount,
    start,
    transitions,
    observations_prob,
    rewards,
  }
}
