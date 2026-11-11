{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs =
    { self, nixpkgs }:
    let
      systems = [
        "x86_64-linux"
        "aarch64-linux"
      ];

      forAllSystems = nixpkgs.lib.genAttrs systems;
    in
    {
      devShells = forAllSystems (
        system:
        let
          pkgs = import nixpkgs {
            inherit system;
          };

          node = pkgs.nodejs_26;

          pnpm = pkgs.pnpm_12;
        in
        {
          default = pkgs.mkShell {
            packages = [
              node
              pnpm
              pkgs.openssl
              pkgs.prisma-engines
            ];

            shellHook = ''
              export PKG_CONFIG_PATH="${pkgs.openssl.dev}/lib/pkgconfig"
              export PRISMA_SCHEMA_ENGINE_BINARY="${pkgs.prisma-engines}/bin/schema-engine"
              export PRISMA_FMT_BINARY="${pkgs.prisma-engines}/bin/prisma-fmt"

              echo "Node: $(node --version)"
              echo "pnpm: $(pnpm --version)"
            '';
          };
        }
      );
    };
}
