# Versions

The [plugin manifest](plugin.json) supplies the native server version.
Keep the installer, plugin manifests, and marketplaces on that same
three-part version. Skill versions describe their own content.

The [release workflow](.github/workflows/native.yml) tests each platform.
For an approved `vX.Y.Z` tag, it verifies that the version matches, checks
all three binary digests, and creates a draft with the installer and licenses.
Review the artifacts before publication. Keep historical tags immutable.
The [release history](CHANGELOG.md) records published versions only.
