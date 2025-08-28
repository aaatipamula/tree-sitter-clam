/**
 * @file A parser for the basic lambda calculus
 * @author Aniketh Aatipamula <aaatipamula@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "clam",

  rules: {
    source_file: $ => $.lambda,

    // Transient production rules
    _lambda: $ => choice(
      $.lambda,
      $.app,
    ),

    _app: $ => choice(
      $._atom,
    ),

    _atom: $ => choice(
      seq('(', $.lambda ,')'),
      $.identifier,
    ),

    // These rules will show up in the parse tree
    app: $ => seq($._app, $._atom),
    lambda: $ => seq('\\', field("param", $.identifier), '.', $._lambda),
    identifier: $ => /[a-zA-Z1-9]/,
  },
});
