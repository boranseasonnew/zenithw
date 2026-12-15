# ZenithW on Arch Linux

`zenithw-bin` packages the official ZenithW Desktop 5.1.0 release for x86_64. The recipe checks the SHA-256 digest of the published DEB before extracting the desktop app. This recipe is distributed from GitHub.

With Git and Arch's `base-devel` installed, run these commands as a regular user. `makepkg` asks for elevated permissions when it installs dependencies and the built package.

```sh
git clone --depth 1 --filter=blob:none --sparse https://github.com/boranseasonnew/zenithw.git
cd zenithw
git sparse-checkout set desktop/packaging/arch
cd desktop/packaging/arch
makepkg -si
```

Open **ZenithW** from the desktop menu or run `zenithw-desktop`. To update, pull the latest recipe from GitHub and run `makepkg -si` again.
