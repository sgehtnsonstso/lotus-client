import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import ts from 'typescript'
const read = file => readFileSync(file, 'utf8')
async function load(source) {
  const {outputText} = ts.transpileModule(source, {compilerOptions: {
    module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020
  }})
  return import('data:text/javascript;base64,' + Buffer.from(outputText).toString('base64'))
}
const {RELEASES,KNOWN_ISSUES,RELEASE_VERSION} = await load(read('src/releases.ts'))
const {languages,translate,dictionary} = await load(read('src/i18n.ts')
  .replace('import uiLocales from "./ui-locales.json";', () => 'const uiLocales = '+ read('src/ui-locales.json')+';')+'\nexport {dictionary};')
assert.equal(RELEASE_VERSION,JSON.parse(read('package.json')).version)
assert.equal(RELEASES[0].version,RELEASE_VERSION)
assert.equal(new Set(RELEASES.map(r=>r.version)).size,RELEASES.length)
const keys = new Set(['Neu in Version','Vollständigen Changelog anzeigen','Weiter','Schließen','Öffnen','Version','Versionsverlauf','Frühere Versionen im Überblick','Versionshistorie und Änderungen.','Bekannte Fehler und Einschränkungen.'])
for(const g of [...KNOWN_ISSUES,...RELEASES.flatMap(r=>r.groups)]) {
  if(g.title) keys.add(g.title)
  assert.ok(g.items.length)
  g.items.forEach(k=>keys.add(k))
}
for(const k of keys) {
  assert.ok(k.trim())
  assert.equal(dictionary[k]?.length,languages.length-1,k)
  for(const [i,[lang]] of languages.entries()){
    if(i)assert.ok(dictionary[k][i-1]?.trim(),lang+' '+k)
    assert.equal(translate(lang,k),i?dictionary[k][i-1]:k)
  }
}
function output(path,content){
  if(process.argv.includes('--write'))writeFileSync(path,content)
  else assert.ok(read(path)===content,'Regenerate '+path+' with node scripts/release-notes.mjs --write')
}
for(const [lang] of languages){
  const path = (code,name)=>code==='de'?name+'.md':'docs/'+code+'/'+name+'.md'
  const t=k=>translate(lang,k)
  if(lang!=='de'&&process.argv.includes('--write'))mkdirSync('docs/'+lang,{recursive:true})
  const links=name=>languages.map(([code,label])=>'['+label+']('+(lang==='de'?'':'../../')+path(code,name)+')').join(' · ')
  const list=g=>g.items.map(k=>'- '+t(k)).join('\n')
  const history=RELEASES.map(r=>(r.version==='1.7.1'?'## '+t('Frühere Versionen im Überblick')+'\n\n':'')+'## '+r.version+'\n\n'+r.groups.map(g=>(g.title?'### '+t(g.title)+'\n\n':'')+list(g)).join('\n\n')).join('\n\n')
  output(path(lang,'CHANGELOG'),'# Lotus Client · '+t('Versionsverlauf')+'\n\n'+links('CHANGELOG')+'\n\n['+t('Bekannte Probleme')+'](KNOWN_ISSUES.md)\n\n'+history+'\n')
  output(path(lang,'KNOWN_ISSUES'),'# Lotus Client '+RELEASE_VERSION+'\n\n'+links('KNOWN_ISSUES')+'\n\n['+t('Versionsverlauf')+'](CHANGELOG.md)\n\n'+KNOWN_ISSUES.map(g=>'## '+t(g.title)+'\n\n'+list(g)).join('\n\n')+'\n')
}
console.log(RELEASES.length,'releases,',keys.size,'keys,',languages.length,'languages')
