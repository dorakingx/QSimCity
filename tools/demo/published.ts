/**
 * Where the demo recording is published, and what that copy is.
 *
 * One definition shared by the README's generated demo block, the recorder
 * that writes `release-evidence/demo/demo-manifest.json`, and the gate that
 * checks that manifest. Before this existed the README linked the published
 * video while the manifest, the WISER submission and the AI-use disclosure
 * still said no upload had happened, because each held its own copy of the
 * fact.
 *
 * A constant rather than a measurement: it does not vary per run and is not
 * produced after the tree closes, so it is safe inside a block that lands in
 * a tree-hashed document.
 *
 * The published copy is not the file in this repository. The owner uploaded
 * an earlier recording of the same scripted walkthrough by hand; the
 * repository copy is re-recorded by `pnpm demo:record` whenever the source
 * tree changes, because the gate binds it to that tree. The two show the
 * same walkthrough but are not byte-identical, and nothing here claims
 * they are.
 */
export const PUBLISHED_DEMO = {
  url: 'https://youtu.be/I05IFasLJWY',
  platform: 'YouTube',
  visibility: 'unlisted',
  uploadedBy: 'the project owner, by hand',
  sameBytesAsRepositoryCopy: false,
} as const;
