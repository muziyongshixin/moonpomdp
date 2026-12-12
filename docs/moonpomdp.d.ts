import type * as MoonBit from "./moonbit.d.ts";

export function plan_online_pomcp(source: MoonBit.String,
                                  belief_json: MoonBit.String,
                                  simulations: MoonBit.Int,
                                  seed: MoonBit.Int): MoonBit.String;

export function step_belief(source: MoonBit.String,
                            belief_json: MoonBit.String,
                            action_idx: MoonBit.Int,
                            obs_idx: MoonBit.Int): MoonBit.String;

export function solve_cassandra(source: MoonBit.String,
                                belief_json: MoonBit.String,
                                exact_horizon: MoonBit.Int): MoonBit.String;

export function list_presets(): MoonBit.String;
