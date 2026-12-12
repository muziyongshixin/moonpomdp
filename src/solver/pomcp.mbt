///|
/// Result of an online POMCP (Bellman-Backup Belief-Tree UCT) search from a single query belief.
#derive(Eq, Debug)
pub struct PomcpPlan {
  best_action : Int32
  estimated_value : Double
  action_values : Array[Double]
  action_visits : Array[Int32]
  total_simulations : Int32
  tree_nodes : Int32
}

///|
priv struct PomcpNode {
  mut visits : Int32
  mut value_est : Double
  action_children : Array[Int32]
}

///|
priv struct ActionNode {
  mut visits : Int32
  mut reward_sum : Double
  mut q_est : Double
  obs_children : Array[Int32]
  obs_visits : Array[Int32]
}

///|
priv struct PomcpTree {
  belief_nodes : Array[PomcpNode]
  action_nodes : Array[ActionNode]
  num_actions : Int32
  num_obs : Int32
}

///|
fn PomcpTree::new(num_actions : Int32, num_obs : Int32) -> PomcpTree {
  let root : PomcpNode = {
    visits: 0,
    value_est: 0.0,
    action_children: Array::make(num_actions, -1),
  }
  { belief_nodes: [root], action_nodes: [], num_actions, num_obs, }
}

///|
fn PomcpTree::get_or_create_action(
  self : PomcpTree,
  b_node : Int32,
  action : Int32,
) -> Int32 {
  let existing = self.belief_nodes[b_node].action_children[action]
  if existing >= 0 {
    return existing
  }
  let idx = self.action_nodes.length()
  self.action_nodes.push({
    visits: 0,
    reward_sum: 0.0,
    q_est: 0.0,
    obs_children: Array::make(self.num_obs, -1),
    obs_visits: Array::make(self.num_obs, 0),
  })
  self.belief_nodes[b_node].action_children[action] = idx
  idx
}

///|
fn PomcpTree::get_or_create_obs(
  self : PomcpTree,
  a_node : Int32,
  obs : Int32,
) -> Int32 {
  let existing = self.action_nodes[a_node].obs_children[obs]
  if existing >= 0 {
    return existing
  }
  let idx = self.belief_nodes.length()
  self.belief_nodes.push({
    visits: 0,
    value_est: 0.0,
    action_children: Array::make(self.num_actions, -1),
  })
  self.action_nodes[a_node].obs_children[obs] = idx
  idx
}

///|
/// Sample next hidden state `s'` and observation `o` given `(s, a)`.
fn sample_step(
  pomdp : @model.Pomdp,
  s : Int32,
  a : Int32,
  rng : Rng,
) -> (Int32, Int32, Double) {
  let n = pomdp.num_states()
  let k = pomdp.num_observations()
  let u1 = rng.next_double()
  let mut acc = 0.0
  let mut sp = n - 1
  for i = 0; i < n; i = i + 1 {
    acc = acc + pomdp.transition(s, a, i)
    if u1 < acc {
      sp = i
      break
    }
  }
  let u2 = rng.next_double()
  let mut acc_o = 0.0
  let mut obs = k - 1
  for o = 0; o < k; o = o + 1 {
    acc_o = acc_o + pomdp.obs_prob_given_state(a, sp, o)
    if u2 < acc_o {
      obs = o
      break
    }
  }
  (sp, obs, pomdp.reward(s, a))
}

///|
/// Safe Blind-policy rollout from hidden state `s` up to remaining `depth`.
fn rollout(
  pomdp : @model.Pomdp,
  start_state : Int32,
  depth : Int32,
  default_action : Int32,
  rng : Rng,
) -> Double {
  let gamma = pomdp.discount
  let mut s = start_state
  let mut total = 0.0
  let mut disc = 1.0
  for _d = 0; _d < depth; _d = _d + 1 {
    let (sp, _, r) = sample_step(pomdp, s, default_action, rng)
    total = total + disc * r
    disc = disc * gamma
    s = sp
    if disc < 1.0e-5 {
      break
    }
  }
  total
}

///|
/// Recursive Bellman-Backup POMCP simulation pass (Silver & Veness 2010 + THTS Max-Backup).
///
/// Instead of backing up raw exploratory Monte-Carlo returns (which suffer downward bias
/// whenever UCB forces exploration of catastrophic actions deep in the tree), each internal
/// node recomputes:
///   `Q(h, a) = mean_R(h, a) + gamma * sum_o (N(h,a,o) / N(h,a)) * V(h a o)`
///   `V(h)    = max_{a: N(h,a) > 0} Q(h, a)`
fn simulate_pomcp(
  pomdp : @model.Pomdp,
  tree : PomcpTree,
  node_idx : Int32,
  state : Int32,
  depth : Int32,
  exploration : Double,
  default_action : Int32,
  rng : Rng,
) -> Unit {
  if depth <= 0 {
    return
  }
  let node = tree.belief_nodes[node_idx]
  if node.visits == 0 {
    node.visits = 1
    node.value_est = rollout(pomdp, state, depth, default_action, rng)
    return
  }

  let m = pomdp.num_actions()
  let mut chosen_a = 0
  let mut found_unvisited = false
  for a = 0; a < m; a = a + 1 {
    let a_idx = node.action_children[a]
    if a_idx < 0 || tree.action_nodes[a_idx].visits == 0 {
      chosen_a = a
      found_unvisited = true
      break
    }
  }
  if !found_unvisited {
    let log_n = @math.ln(node.visits.to_double())
    let mut best_score = -1.0e300
    for a = 0; a < m; a = a + 1 {
      let an = tree.action_nodes[node.action_children[a]]
      let bonus = exploration * (log_n / an.visits.to_double()).sqrt()
      let score = an.q_est + bonus
      if score > best_score {
        best_score = score
        chosen_a = a
      }
    }
  }

  let a_node_idx = tree.get_or_create_action(node_idx, chosen_a)
  let (sp, obs, r) = sample_step(pomdp, state, chosen_a, rng)
  let child_idx = tree.get_or_create_obs(a_node_idx, obs)

  simulate_pomcp(
    pomdp,
    tree,
    child_idx,
    sp,
    depth - 1,
    exploration,
    default_action,
    rng,
  )

  // Empirical Bellman backup at action node `(h, chosen_a)`
  let an = tree.action_nodes[a_node_idx]
  an.visits = an.visits + 1
  an.reward_sum = an.reward_sum + r
  an.obs_visits[obs] = an.obs_visits[obs] + 1

  let inv_n = 1.0 / an.visits.to_double()
  let mean_r = an.reward_sum * inv_n
  let mut exp_future = 0.0
  let k = pomdp.num_observations()
  for o = 0; o < k; o = o + 1 {
    let ov = an.obs_visits[o]
    if ov > 0 {
      let c_idx = an.obs_children[o]
      exp_future = exp_future +
        ov.to_double() * inv_n * tree.belief_nodes[c_idx].value_est
    }
  }
  an.q_est = mean_r + pomdp.discount * exp_future

  // Max-Bellman backup at belief node `h`
  let bn = tree.belief_nodes[node_idx]
  bn.visits = bn.visits + 1
  let mut best_q = -1.0e300
  for a = 0; a < m; a = a + 1 {
    let ai = bn.action_children[a]
    if ai >= 0 && tree.action_nodes[ai].visits > 0 {
      let q = tree.action_nodes[ai].q_est
      if q > best_q {
        best_q = q
      }
    }
  }
  bn.value_est = best_q
}

///|
/// Online POMCP Planner (Bellman-Backup UCT History-Tree Search):
/// Plans online directly from `belief` with deterministic SplitMix64 PRNG and
/// empirical Bellman backup at internal tree nodes (eliminating exploratory regret bias).
pub fn plan_pomcp(
  pomdp : @model.Pomdp,
  belief : @model.Belief,
  simulations~ : Int32 = 2000,
  max_depth~ : Int32 = 20,
  exploration~ : Double = 0.0,
  seed~ : UInt64 = 777UL,
) -> PomcpPlan {
  let m = pomdp.num_actions()
  let k = pomdp.num_observations()
  let rng = Rng::new(seed)
  let tree = PomcpTree::new(m, k)
  let default_action = solve_blind(pomdp).start_action

  let c = if exploration > 0.0 {
    exploration
  } else {
    let span = (pomdp.max_reward() - pomdp.min_reward()) * 0.5
    if span > 1.0 {
      span
    } else {
      5.0
    }
  }

  for _sim = 0; _sim < simulations; _sim = _sim + 1 {
    let s = rng.sample_categorical(belief.probs)
    simulate_pomcp(pomdp, tree, 0, s, max_depth, c, default_action, rng)
  }

  let action_values = Array::make(m, 0.0)
  let action_visits = Array::make(m, 0)
  let mut best_a = 0
  let mut best_q = -1.0e300
  for a = 0; a < m; a = a + 1 {
    let a_idx = tree.belief_nodes[0].action_children[a]
    if a_idx >= 0 {
      let an = tree.action_nodes[a_idx]
      action_visits[a] = an.visits
      let q = if an.visits > 0 { an.q_est } else { -1.0e300 }
      action_values[a] = q
      if q > best_q {
        best_q = q
        best_a = a
      }
    }
  }
  {
    best_action: best_a,
    estimated_value: best_q,
    action_values,
    action_visits,
    total_simulations: simulations,
    tree_nodes: tree.belief_nodes.length(),
  }
}
