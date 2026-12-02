import {execFileSync} from 'node:child_process';
import {mkdir,cp,writeFile,readdir,copyFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url)); const dest=path.join(root,'ai');const deps=path.join(root,'.ai-deps');
await mkdir(dest,{recursive:true}); await mkdir(deps,{recursive:true});
console.log('Installing MediaPipe Tasks Vision (local runtime)…');
const npm=process.platform==='win32'?'npm.cmd':'npm';execFileSync(npm,['install','--prefix',deps,'--no-audit','--no-fund','@mediapipe/tasks-vision@0.10.21'],{stdio:'inherit',shell:process.platform==='win32'});
const pkg=path.join(deps,'node_modules','@mediapipe','tasks-vision');
await copyFile(path.join(pkg,'vision_bundle.mjs'),path.join(dest,'vision_bundle.mjs'));
await cp(path.join(pkg,'wasm'),path.join(dest,'wasm'),{recursive:true});
const model='https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/1/selfie_segmenter.tflite';
let r=await fetch(model);if(!r.ok)throw Error('Model download failed: '+r.status);await writeFile(path.join(dest,'selfie_segmenter.tflite'),new Uint8Array(await r.arrayBuffer()));
try{await copyFile(path.join(pkg,'LICENSE'),path.join(dest,'MEDIAPIPE-LICENSE.txt'))}catch{}
await writeFile(path.join(dest,'SOURCES.txt'),'Runtime: @mediapipe/tasks-vision@0.10.21\nModel: '+model+'\nCheck upstream model/runtime license before commercial redistribution.');
console.log('AI assets installed. Run node serve-local.mjs and open http://127.0.0.1:8787/');
