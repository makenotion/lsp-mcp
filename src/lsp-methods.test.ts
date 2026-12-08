import { expect, test } from "vitest"
import { getLspMethods } from "./lsp-methods"

test("workspace/executeCommand is not exposed by default", async () => {
	const ids = (await getLspMethods()).map(m => m.id)
	expect(ids).toContain("textDocument/hover")
	expect(ids).not.toContain("workspace/executeCommand")
})
