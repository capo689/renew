import fs from "node:fs";
import path from "node:path";
const root=process.cwd();
const deck=JSON.parse(fs.readFileSync(path.join(root,"content/renew-copy-deck.json"),"utf8"));
const manifest=JSON.parse(fs.readFileSync(path.join(root,"content/renew-asset-manifest.json"),"utf8"));
const files=[];
function walk(dir){for(const item of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,item.name);if(item.isDirectory())walk(p);else if(/\.(tsx?|mjs)$/.test(item.name))files.push(p)}}
for(const d of ["app","components","content","lib"])walk(path.join(root,d));
const source=files.map(f=>fs.readFileSync(f,"utf8")).join("\n");
const copyRefs=[
  ...[...source.matchAll(/(?:copyId|data-copy-id)=["']([\w.-]+)["']/g)].map(m=>m[1]),
  ...[...source.matchAll(/copy\(["']([\w.-]+)["']\)/g)].map(m=>m[1]),
];
const missing=[...new Set(copyRefs.filter(id=>!deck.records[id]))];
const missingAssets=[];for(const [id,a] of Object.entries(manifest.assets)){if(a.status==="generated-replaceable"&&!fs.existsSync(path.join(root,"public",a.src)))missingAssets.push(id)}
if(missing.length||missingAssets.length){console.error({missing,missingAssets});process.exit(1)}
console.log(`Validated ${Object.keys(deck.records).length} copy records and ${Object.keys(manifest.assets).length} asset records.`);
