from unittest import TestCase

import tree_sitter
import tree_sitter_clam


class TestLanguage(TestCase):
    def test_can_load_grammar(self):
        try:
            tree_sitter.Language(tree_sitter_clam.language())
        except Exception:
            self.fail("Error loading CLam grammar")
