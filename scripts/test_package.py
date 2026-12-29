import re
import unittest

import package


class DocumentationTests(unittest.TestCase):
    def test_release_guides_keep_fragments_and_resolve_link_targets(self):
        for name in ("README.md", "README.en.md", "README.zh-CN.md", "INSTALL.md", "VALIDATION.md"):
            data = (package.ROOT / name).read_bytes()
            text = package.release_markdown(data, package.RELEASE_DOC_LINKS).decode()
            for target in re.findall(r"\]\(([^)]+)\)", text):
                relative = target.partition("#")[0]
                if relative and not relative.startswith(("https://", "http://", "obsidian://")):
                    if relative.endswith("/"):
                        self.assertTrue(any(file.startswith(relative) for file in package.THEME_FILES), target)
                    else:
                        self.assertIn(relative, package.THEME_FILES, (name, target))
        link = b"[notes](annotations/README.md#example)"
        self.assertIn(b"README.md#example)", package.release_markdown(link, package.RELEASE_DOC_LINKS))
