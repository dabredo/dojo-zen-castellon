#!/usr/bin/env node
import { runBorradoresCommand } from '../src/commands/borradores.js';

function printHelp() {
  console.log(`
articulos — Editor y publicador de artículos para Dojo Zen Castelló

Uso:
  articulos [--watch]   Abre el menú principal (borradores, crear, editar publicados)
  articulos --help      Muestra esta ayuda
`);
}

async function main() {
  const args = process.argv.slice(2);
  const watch = args.includes('--watch');
  const positional = args.filter((a) => !a.startsWith('--'));

  if (args.includes('--help') || args.includes('-h')) {
    printHelp();
    process.exit(0);
  }

  if (positional.length > 0) {
    console.error(`Comando desconocido: "${positional[0]}".`);
    printHelp();
    process.exit(1);
  }

  await runBorradoresCommand({ watch });
}

main().catch((err) => {
  if (err?.name === 'ExitPromptError') {
    console.log('\nOperación cancelada.');
    process.exit(0);
  }
  console.error(`\nError: ${err.message}`);
  process.exit(1);
});
