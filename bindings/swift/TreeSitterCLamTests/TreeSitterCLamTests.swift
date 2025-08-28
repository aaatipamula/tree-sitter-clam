import XCTest
import SwiftTreeSitter
import TreeSitterClam

final class TreeSitterClamTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_clam())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading CLam grammar")
    }
}
