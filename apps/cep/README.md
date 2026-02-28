# apps/cep

Minimal CEP panel skeleton for Photoshop 2018-2020.

## Runtime and Host

- Host range in `CSXS/manifest.xml`: Photoshop `19.x` to `21.x` (`[19.0,22.0]`).
- `RequiredRuntime` defaults to `7.0` for better compatibility with some CC2018 setups.
- If PS2019/2020 environment requires it, test switching runtime version (for example to 8.0) before release.

## Local Install Path

- macOS: `~/Library/Application Support/Adobe/CEP/extensions/`
- Windows: `%AppData%/Adobe/CEP/extensions/`

Copy the entire folder:

- `/Users/riho/Desktop/FR DEMO/apps/cep`

as an extension directory under the CEP extensions path (ensure `CSXS/manifest.xml` remains inside the copied root).

## Verify "Button -> Host Alert" Path

1. Restart Photoshop after installation.
2. Open **Window > Extensions > FR CEP Panel**.
3. Input prompt and click **Run Host Script**.
4. Photoshop should show alert: `FR CEP OK: <prompt>`.
5. Panel output should show `host result: ok`.

## Debug Mode (Optional in development)

Some environments require CEP debug mode:

- macOS example: `defaults write com.adobe.CSXS.7 PlayerDebugMode 1`
- Windows example: set `PlayerDebugMode=1` under `HKEY_CURRENT_USER/Software/Adobe/CSXS.7`

Manifest changes usually require Photoshop restart.
