# Matrix — Your Personal AI Workspace

Matrix is a personal AI workspace maintained by Ferreira Technology. It brings model providers, Copilots, Skills, MCP, RAG, tools, and local memory together in a Windows desktop application.

Matrix is a maintained derivative of Chatbox Community Edition 1.24.4. The original project, GPLv3 license, copyright notices, and technical attributions remain preserved; see [ATTRIBUTIONS.md](ATTRIBUTIONS.md) and [LICENSE](LICENSE).

## Features

- Multiple model providers, including local Ollama models and compatible APIs.
- Copilots, Skills, MCP servers, RAG, tools, and persistent local memory.
- Portuguese interface and the original internationalization system.
- Local profile storage with no Matrix subscription requirement.
- Manual update controls; automatic external updating is disabled in this distribution.

## Download

The Windows x64 installer is published in the [Matrix v1.0.0 release](https://github.com/ferreiratechnology2025-max/matrix/releases/tag/v1.0.0).

The installer is unsigned because no code-signing certificate or signing service is part of this release. Windows may show its normal SmartScreen warning for an unsigned application. Verify the installer with `SHA256SUMS.txt` from the release before running it.

## Requirements

- Windows 10 or later, x64.
- Microsoft Visual C++ Redistributable 2015–2022 (x64). The installer can offer to download it from Microsoft when it is missing.
- Ollama is optional and is only needed for local Ollama models.

## Install and use

1. Download `Matrix-1.0.0-Setup-x64.exe` from the release page.
2. Run the installer and choose the installation directory.
3. Open Matrix and configure a model provider under **Configurações → Modelos → Fornecedor do Modelo**.
4. For a local Ollama provider, install Ollama separately, start its local service, and select an available model in Matrix.

Provider APIs may require credentials supplied by the user. Matrix does not provide or bundle third-party API keys.

## Build from source

The official build uses Node `22.23.2` and pnpm `10.33.0`.

```powershell
.\BUILD_MATRIX.ps1
pnpm exec electron-builder build --win nsis --x64 --publish never
```

The build script resolves Node and pnpm from `PATH`. For an explicit toolchain, set `MATRIX_NODE_PATH` and `MATRIX_PNPM_PATH` to the compatible executables or pnpm script before running it. The Windows release target is x64-only and is intentionally unsigned.

The development launcher accepts `MATRIX_PROFILE_PATH`. If it is not set, it uses `%LOCALAPPDATA%\Matrix\Profile`. Set it explicitly when an existing local profile must be opened; the launcher does not migrate or delete profiles.

## Privacy and external services

Matrix stores its local profile on the user’s computer. Conversations, provider settings, memory, and other profile data can be sent to a provider only when the user configures and uses that provider. External providers, Ollama, MCP servers, RAG sources, and integrations have their own terms and privacy policies.

Matrix does not require a Chatbox account or subscription. References to Chatbox that remain in the source identify preserved technical contracts, external integrations, or the original project attribution; they do not represent a Matrix account requirement.

## Known limitations

- This release provides a Windows x64 installer only.
- The installer is unsigned.
- Provider availability and behavior depend on each configured provider.
- Automatic updating is disabled; releases are installed manually.
- Some original technical namespaces remain for compatibility with existing data and integrations.

## Contributing

Please open an issue or pull request in the public repository with a clear description of the change and its test evidence. Preserve the GPLv3 license, original copyright notices, technical integration contracts, and the distinction between Matrix changes and third-party services.

## License and attribution

Matrix is distributed under the GNU General Public License v3.0. See [LICENSE](LICENSE) and [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for the original project, preserved notices, and distribution notes.
