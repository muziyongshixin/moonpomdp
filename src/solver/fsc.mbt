///|
/// A single node in an extracted Finite-State Controller (Policy Graph).
#derive(Eq, Debug)
pub struct FscNode {
  id : Int32
  action : Int32
  action_name : String
  /// Transition table indexed by observation `o`: `next_node[o]`.
  next_node : Array[Int32]
  witness_belief : @model.Belief
  expected_value : Double
}

///|
/// A deterministic Finite-State Controller (FSC / Policy Graph) extracted from an `AlphaSet`.
#derive(Eq, Debug)
pub struct FiniteStateController {
  start_node : Int32
  nodes : Array[FscNode]
}

///|
/// Extract a Finite-State Controller (Policy Graph) from an `AlphaSet`.
///
/// Uses LP witness beliefs (with fallback to simplex corners/start) to compute
/// the successor controller node `eta(i, o)` reached after executing node `i`'s action
/// and observing `o`.
pub fn extract_fsc(
  pomdp : @model.Pomdp,
  alpha_set : @alpha.AlphaSet,
) -> FiniteStateController {
  let k = pomdp.num_observations()
  let nv = alpha_set.len()
  let witnesses = @alpha.extract_witnesses(alpha_set, tol=1.0e-9)

  // Map vector index -> witness belief (fallback to start_belief if near-boundary)
  let node_beliefs : Array[@model.Belief] = Array::make(
    nv,
    pomdp.start_belief(),
  )
  for i = 0; i < witnesses.length(); i = i + 1 {
    let (vidx, w) = witnesses[i]
    node_beliefs[vidx] = w.belief
  }

  let nodes : Array[FscNode] = []
  for i = 0; i < nv; i = i + 1 {
    let av = alpha_set.vectors[i]
    let b = node_beliefs[i]
    let next_node = Array::make(k, i)
    for o = 0; o < k; o = o + 1 {
      match pomdp.update_belief(b, av.action, o) {
        Some((b_next, _)) => {
          let (_, _, next_idx) = alpha_set.evaluate(b_next)
          next_node[o] = next_idx
        }
        None => next_node[o] = i
      }
    }
    nodes.push({
      id: i,
      action: av.action,
      action_name: pomdp.actions[av.action],
      next_node,
      witness_belief: b,
      expected_value: av.eval(b),
    })
  }
  let (_, _, start_node) = alpha_set.evaluate(pomdp.start_belief())
  { start_node, nodes, }
}

///|
/// Render a Finite-State Controller as a Mermaid `stateDiagram-v2` flowchart.
pub fn FiniteStateController::to_mermaid(
  self : FiniteStateController,
  pomdp : @model.Pomdp,
) -> String {
  let buf = StringBuilder()
  buf.write_string("stateDiagram-v2\n")
  buf.write_string("  [*] --> n\{self.start_node}\n")
  for i = 0; i < self.nodes.length(); i = i + 1 {
    let node = self.nodes[i]
    buf.write_string("  n\{node.id} : #\{node.id} [\{node.action_name}]\n")
  }
  for i = 0; i < self.nodes.length(); i = i + 1 {
    let node = self.nodes[i]
    for o = 0; o < node.next_node.length(); o = o + 1 {
      let dst = node.next_node[o]
      buf.write_string("  n\{node.id} --> n\{dst} : \{pomdp.observations[o]}\n")
    }
  }
  buf.to_string()
}

///|
/// Render a Finite-State Controller as Graphviz DOT.
pub fn FiniteStateController::to_dot(
  self : FiniteStateController,
  pomdp : @model.Pomdp,
) -> String {
  let buf = StringBuilder()
  buf.write_string("digraph FSC {\n")
  buf.write_string("  rankdir=LR;\n")
  for i = 0; i < self.nodes.length(); i = i + 1 {
    let node = self.nodes[i]
    let shape = if node.id == self.start_node {
      "doublecircle"
    } else {
      "circle"
    }
    buf.write_string(
      "  n\{node.id} [shape=\{shape}, label=\"#\{node.id}\\n\{node.action_name}\"];\n",
    )
  }
  for i = 0; i < self.nodes.length(); i = i + 1 {
    let node = self.nodes[i]
    for o = 0; o < node.next_node.length(); o = o + 1 {
      let dst = node.next_node[o]
      buf.write_string(
        "  n\{node.id} -> n\{dst} [label=\"\{pomdp.observations[o]}\"];\n",
      )
    }
  }
  buf.write_string("}\n")
  buf.to_string()
}
