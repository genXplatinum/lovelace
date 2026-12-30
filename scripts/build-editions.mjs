import { build } from 'vite';

export function buildEditions() {
  return build({
    configFile:false,
    publicDir:false,
    logLevel:'error',
    build:{
      target:'es2020', outDir:'dist/editions', emptyOutDir:false,
      lib:{entry:'src/editions/viewer.js',formats:['es'],fileName:()=> 'atelier.js'},
      minify:'oxc'
    }
  });
}
